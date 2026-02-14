import { dev } from '$app/environment';
import { createOrder, listOrders } from '$lib/server/orders';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
	const contentType = request.headers.get('content-type') ?? '';
	if (!contentType.includes('application/json')) {
		return json({ error: 'Expected application/json payload.' }, { status: 415 });
	}

	let payload: unknown;
	try {
		payload = await request.json();
	} catch {
		return json({ error: 'Invalid JSON payload.' }, { status: 400 });
	}

	const result = await createOrder(payload);
	if (!result.ok) {
		return json({ error: 'Validation failed.', issues: result.errors }, { status: 400 });
	}

	return json({ id: result.order.id }, { status: 201 });
};

export const GET: RequestHandler = async () => {
	if (!dev) {
		return json({ error: 'Not found.' }, { status: 404 });
	}

	return json({ orders: await listOrders() });
};
