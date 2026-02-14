import { createClient } from '@libsql/client';
import { randomUUID } from 'crypto';
import { mkdirSync } from 'fs';
import { dirname, resolve } from 'path';
import * as v from 'valibot';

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

// Valibot schema for order validation
const OrderPayloadSchema = v.object({
	email: v.pipe(
		v.string('Email is required.'),
		v.nonEmpty('Email is required.'),
		v.email('Email is invalid.')
	),
	firstName: v.pipe(v.string('First name is required.'), v.nonEmpty('First name is required.')),
	lastName: v.pipe(v.string('Last name is required.'), v.nonEmpty('Last name is required.')),
	phone: v.optional(v.string()),
	address: v.pipe(v.string('Address is required.'), v.nonEmpty('Address is required.')),
	city: v.pipe(v.string('City is required.'), v.nonEmpty('City is required.')),
	state: v.pipe(v.string('State is required.'), v.nonEmpty('State is required.')),
	zipCode: v.pipe(
		v.string('ZIP code is required.'),
		v.nonEmpty('ZIP code is required.'),
		v.regex(/^\d{5}(-\d{4})?$/, 'ZIP code is invalid.')
	),
	country: v.pipe(v.string('Country is required.'), v.nonEmpty('Country is required.')),
	cardName: v.pipe(
		v.string('Name on card is required.'),
		v.nonEmpty('Name on card is required.')
	),
	cardNumber: v.pipe(
		v.string('Card number is required.'),
		v.nonEmpty('Card number is required.'),
		v.transform((val) => val.replace(/\s/g, '')),
		v.regex(/^\d{13,19}$/, 'Card number is invalid.')
	),
	expiry: v.pipe(
		v.string('Expiry date is required.'),
		v.nonEmpty('Expiry date is required.'),
		v.regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Expiry date is invalid.')
	),
	cvv: v.pipe(
		v.string('CVV is required.'),
		v.nonEmpty('CVV is required.'),
		v.regex(/^\d{3,4}$/, 'CVV is invalid.')
	),
	saveInfo: v.pipe(v.unknown(), v.transform((val) => val === true)),
	newsletter: v.pipe(v.unknown(), v.transform((val) => val === true))
});

export const createOrder = async (payload: unknown): Promise<OrderCreateResult> => {
	// Validate and parse payload with Valibot
	const result = v.safeParse(OrderPayloadSchema, payload);

	if (!result.success) {
		const errors: Record<string, string> = {};
		for (const issue of result.issues) {
			if (issue.path && issue.path.length > 0) {
				const key = String(issue.path[0].key);
				errors[key] = issue.message;
			}
		}
		return { ok: false, errors };
	}

	const {
		email,
		firstName,
		lastName,
		phone: phoneRaw,
		address,
		city,
		state,
		zipCode,
		country,
		cardName,
		cardNumber,
		expiry,
		saveInfo,
		newsletter
	} = result.output;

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
