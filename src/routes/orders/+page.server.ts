import { listOrders } from '$lib/server/orders';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const orders = await listOrders();
	return { orders };
};
