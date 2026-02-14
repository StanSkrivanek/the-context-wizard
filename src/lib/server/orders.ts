import { createClient } from '@libsql/client';
import { randomUUID } from 'crypto';
import { mkdirSync } from 'fs';
import { dirname, resolve } from 'path';

export type StoredOrder = {
	id: string;
	createdAt: string;
	customer: {
		email: string;
		firstName: string;
		lastName: string;
		phone?: string;
	};
	shipping: {
		address: string;
		city: string;
		state: string;
		zipCode: string;
		country: string;
	};
	payment: {
		cardName: string;
		last4: string;
		expiry: string;
	};
	preferences: {
		saveInfo: boolean;
		newsletter: boolean;
	};
};

export type OrderCreateResult =
	| { ok: true; order: StoredOrder }
	| { ok: false; errors: Record<string, string> };

const dbPath = resolve(process.cwd(), 'data', 'orders.db');
mkdirSync(dirname(dbPath), { recursive: true });

const db = createClient({
	url: `file:${dbPath}`
});

await db.execute(`
	create table if not exists orders (
		id text primary key,
		created_at text not null,
		email text not null,
		first_name text not null,
		last_name text not null,
		phone text,
		address text not null,
		city text not null,
		state text not null,
		zip_code text not null,
		country text not null,
		card_name text not null,
		card_last4 text not null,
		expiry text not null,
		save_info integer not null,
		newsletter integer not null
	);
`);

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const zipRegex = /^\d{5}(-\d{4})?$/;
const cardRegex = /^\d{13,19}$/;
const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
const cvvRegex = /^\d{3,4}$/;

const normalizeString = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');

const normalizeBoolean = (value: unknown): boolean => value === true;

const isRecord = (value: unknown): value is Record<string, unknown> =>
	!!value && typeof value === 'object';

type ValidationRule = {
	field: string;
	value: string;
	required?: boolean;
	regex?: RegExp;
	requiredMessage?: string;
	invalidMessage?: string;
};

const validateFields = (rules: ValidationRule[]): Record<string, string> => {
	const errors: Record<string, string> = {};

	for (const rule of rules) {
		const {
			field,
			value,
			required = true,
			regex,
			requiredMessage = `${field.charAt(0).toUpperCase() + field.slice(1)} is required.`,
			invalidMessage = `${field.charAt(0).toUpperCase() + field.slice(1)} is invalid.`
		} = rule;

		if (required && !value) {
			errors[field] = requiredMessage;
		} else if (value && regex && !regex.test(value)) {
			errors[field] = invalidMessage;
		}
	}

	return errors;
};

export const createOrder = async (payload: unknown): Promise<OrderCreateResult> => {
	if (!isRecord(payload)) {
		return { ok: false, errors: { form: 'Invalid request payload.' } };
	}

	const email = normalizeString(payload.email);
	const firstName = normalizeString(payload.firstName);
	const lastName = normalizeString(payload.lastName);
	const phoneRaw = normalizeString(payload.phone);
	const address = normalizeString(payload.address);
	const city = normalizeString(payload.city);
	const state = normalizeString(payload.state);
	const zipCode = normalizeString(payload.zipCode);
	const country = normalizeString(payload.country);
	const cardName = normalizeString(payload.cardName);
	const cardNumber = normalizeString(payload.cardNumber).replace(/\s/g, '');
	const expiry = normalizeString(payload.expiry);
	const cvv = normalizeString(payload.cvv);
	const saveInfo = normalizeBoolean(payload.saveInfo);
	const newsletter = normalizeBoolean(payload.newsletter);

	const errors = validateFields([
		{ field: 'email', value: email, regex: emailRegex },
		{ field: 'firstName', value: firstName },
		{ field: 'lastName', value: lastName },
		{ field: 'address', value: address },
		{ field: 'city', value: city },
		{ field: 'state', value: state },
		{ field: 'zipCode', value: zipCode, regex: zipRegex, invalidMessage: 'ZIP code is invalid.' },
		{ field: 'country', value: country },
		{
			field: 'cardName',
			value: cardName,
			requiredMessage: 'Name on card is required.'
		},
		{
			field: 'cardNumber',
			value: cardNumber,
			regex: cardRegex,
			requiredMessage: 'Card number is required.',
			invalidMessage: 'Card number is invalid.'
		},
		{
			field: 'expiry',
			value: expiry,
			regex: expiryRegex,
			requiredMessage: 'Expiry date is required.',
			invalidMessage: 'Expiry date is invalid.'
		},
		{ field: 'cvv', value: cvv, regex: cvvRegex }
	]);

	if (Object.keys(errors).length > 0) {
		return { ok: false, errors };
	}

	const order: StoredOrder = {
		id: randomUUID(),
		createdAt: new Date().toISOString(),
		customer: {
			email,
			firstName,
			lastName,
			...(phoneRaw ? { phone: phoneRaw } : {})
		},
		shipping: {
			address,
			city,
			state,
			zipCode,
			country
		},
		payment: {
			cardName,
			last4: cardNumber.slice(-4),
			expiry
		},
		preferences: {
			saveInfo,
			newsletter
		}
	};

	await db.execute({
		sql: `
			insert into orders (
				id,
				created_at,
				email,
				first_name,
				last_name,
				phone,
				address,
				city,
				state,
				zip_code,
				country,
				card_name,
				card_last4,
				expiry,
				save_info,
				newsletter
			) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
		`,
		args: [
			order.id,
			order.createdAt,
			order.customer.email,
			order.customer.firstName,
			order.customer.lastName,
			order.customer.phone ?? null,
			order.shipping.address,
			order.shipping.city,
			order.shipping.state,
			order.shipping.zipCode,
			order.shipping.country,
			order.payment.cardName,
			order.payment.last4,
			order.payment.expiry,
			order.preferences.saveInfo ? 1 : 0,
			order.preferences.newsletter ? 1 : 0
		]
	});

	return { ok: true, order };
};

const mapRowToOrder = (row: Record<string, unknown>): StoredOrder => ({
	id: String(row.id),
	createdAt: String(row.created_at),
	customer: {
		email: String(row.email),
		firstName: String(row.first_name),
		lastName: String(row.last_name),
		...(row.phone ? { phone: String(row.phone) } : {})
	},
	shipping: {
		address: String(row.address),
		city: String(row.city),
		state: String(row.state),
		zipCode: String(row.zip_code),
		country: String(row.country)
	},
	payment: {
		cardName: String(row.card_name),
		last4: String(row.card_last4),
		expiry: String(row.expiry)
	},
	preferences: {
		saveInfo: Boolean(row.save_info),
		newsletter: Boolean(row.newsletter)
	}
});

export const getOrder = async (id: string): Promise<StoredOrder | null> => {
	const result = await db.execute({
		sql: 'select * from orders where id = ? limit 1',
		args: [id]
	});

	const row = result.rows[0];
	return row ? mapRowToOrder(row as Record<string, unknown>) : null;
};

export const listOrders = async (): Promise<StoredOrder[]> => {
	const result = await db.execute('select * from orders order by created_at desc');
	return result.rows.map((row) => mapRowToOrder(row as Record<string, unknown>));
};
