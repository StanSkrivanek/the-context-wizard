import { getOrder } from '$lib/server/orders';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const order = await getOrder(params.id);

	if (!order) {
		throw error(404, 'Order not found.');
	}

	return { order };
};
