<script lang="ts">
	import type { StoredOrder } from '$lib/server/orders';
	import type { PageData } from './$types';
	import { Package } from 'lucide-svelte';

	const props: { data: PageData } = $props();
	const orders: StoredOrder[] = $derived(props.data.orders);

	function formatDate(dateString: string): string {
		const date = new Date(dateString);
		return date.toLocaleString('en-US', {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		});
	}
</script>

<svelte:head>
	<title>Orders - Svelte Wizard</title>
</svelte:head>

<main class="orders-page">
	<div class="container">
		<header class="page-header">
			<div>
				<h1>Orders</h1>
				<p class="subtitle">View all submitted orders from the wizard demo</p>
			</div>
			<a href="/" class="btn btn-secondary">← Back to Home</a>
		</header>

		{#if orders.length === 0}
			<div class="empty-state">
				<div class="empty-icon">
					<Package />
				</div>
				<h2>No orders yet</h2>
				<p>Orders submitted through the checkout wizard will appear here.</p>
				<a href="/checkout" class="btn btn-primary">Create First Order</a>
			</div>
		{:else}
			<div class="table-container">
				<table class="orders-table">
					<thead>
						<tr>
							<th>Order ID</th>
							<th>Customer</th>
							<th>Email</th>
							<th>Location</th>
							<th>Card</th>
							<th>Date</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{#each orders as order (order.id)}
							<tr>
								<td class="order-id">
									<code>{order.id.slice(0, 8)}</code>
								</td>
								<td class="customer-name">
									{order.customer.firstName}
									{order.customer.lastName}
								</td>
								<td class="email">{order.customer.email}</td>
								<td class="location">
									{order.shipping.city}, {order.shipping.state}
								</td>
								<td class="payment">
									<span class="card-info">•••• {order.payment.last4}</span>
								</td>
								<td class="date">{formatDate(order.createdAt)}</td>
								<td class="actions">
									<a href="/orders/{order.id}/confirmation" class="btn-link"> View Details </a>
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>

			<div class="table-footer">
				<p class="count">Total Orders: <strong>{orders.length}</strong></p>
			</div>
		{/if}
	</div>
</main>

<style>
	.orders-page {
		min-height: 100vh;
		background: #fafbfc;
		padding: 2rem 1rem;
	}

	.container {
		max-width: 1400px;
		margin: 0 auto;
	}

	.page-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		margin-bottom: 2rem;
		gap: 2rem;
		flex-wrap: wrap;
	}

	h1 {
		font-size: 2.5rem;
		font-weight: 700;
		margin: 0 0 0.5rem;
		color: #1e293b;
	}

	.subtitle {
		margin: 0;
		color: #64748b;
		font-size: 1.125rem;
	}

	.btn,
	.btn-link {
		padding: 0.75rem 1.5rem;
		font-size: 0.9375rem;
		font-weight: 600;
		border-radius: 8px;
		border: none;
		cursor: pointer;
		text-decoration: none;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		transition: all 0.2s;
	}

	.btn-primary {
		background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
		color: white;
		box-shadow:
			0 4px 12px rgba(99, 102, 241, 0.3),
			0 1px 3px rgba(0, 0, 0, 0.1);
	}

	.btn-primary:hover {
		transform: translateY(-2px);
		box-shadow:
			0 6px 20px rgba(99, 102, 241, 0.4),
			0 2px 5px rgba(0, 0, 0, 0.1);
	}

	.btn-secondary {
		background: white;
		color: #6366f1;
		border: 2px solid #e5e7eb;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
	}

	.btn-secondary:hover {
		border-color: #6366f1;
		box-shadow: 0 4px 12px rgba(99, 102, 241, 0.15);
	}

	/* Empty State */
	.empty-state {
		background: white;
		border-radius: 16px;
		padding: 4rem 2rem;
		text-align: center;
		border: 1px solid #e5e7eb;
	}

	.empty-icon {
		margin-bottom: 1rem;
		color: #6366f1;
	}

	.empty-icon :global(svg) {
		width: 64px;
		height: 64px;
		stroke-width: 1.5px;
	}

	.empty-state h2 {
		font-size: 1.5rem;
		margin: 0 0 0.5rem;
		color: #1e293b;
	}

	.empty-state p {
		margin: 0 0 2rem;
		color: #64748b;
		font-size: 1.0625rem;
	}

	/* Table */
	.table-container {
		background: white;
		border-radius: 12px;
		overflow: hidden;
		border: 1px solid #e5e7eb;
		box-shadow:
			0 4px 12px rgba(0, 0, 0, 0.05),
			0 1px 3px rgba(0, 0, 0, 0.02);
	}

	.orders-table {
		width: 100%;
		border-collapse: collapse;
	}

	thead {
		background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
		border-bottom: 2px solid #e5e7eb;
	}

	th {
		padding: 1rem 1.25rem;
		text-align: left;
		font-size: 0.875rem;
		font-weight: 600;
		color: #475569;
		text-transform: uppercase;
		letter-spacing: 0.025em;
	}

	tbody tr {
		border-bottom: 1px solid #e5e7eb;
		transition: background-color 0.15s;
	}

	tbody tr:hover {
		background: #f8fafc;
	}

	tbody tr:last-child {
		border-bottom: none;
	}

	td {
		padding: 1rem 1.25rem;
		font-size: 0.9375rem;
		color: #1e293b;
	}

	.order-id code {
		background: #f1f5f9;
		padding: 0.25rem 0.5rem;
		border-radius: 4px;
		font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
		font-size: 0.875rem;
		color: #6366f1;
		font-weight: 600;
	}

	.customer-name {
		font-weight: 600;
		color: #1e293b;
	}

	.email {
		color: #64748b;
		font-size: 0.875rem;
	}

	.location {
		color: #64748b;
	}

	.card-info {
		font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
		font-size: 0.875rem;
		color: #64748b;
	}

	.date {
		color: #64748b;
		font-size: 0.875rem;
		white-space: nowrap;
	}

	.actions {
		text-align: right;
	}

	.btn-link {
		padding: 0.5rem 1rem;
		background: transparent;
		color: #6366f1;
		border: 1px solid #e5e7eb;
		font-size: 0.875rem;
	}

	.btn-link:hover {
		background: #f8fafc;
		border-color: #6366f1;
	}

	/* Table Footer */
	.table-footer {
		margin-top: 1.5rem;
		padding: 1rem;
		background: white;
		border-radius: 8px;
		border: 1px solid #e5e7eb;
	}

	.count {
		margin: 0;
		color: #64748b;
		font-size: 0.9375rem;
	}

	.count strong {
		color: #1e293b;
		font-weight: 600;
	}

	/* Responsive */
	@media (max-width: 1024px) {
		.orders-table {
			font-size: 0.875rem;
		}

		th,
		td {
			padding: 0.875rem 1rem;
		}
	}

	@media (max-width: 768px) {
		.orders-page {
			padding: 1.5rem 1rem;
		}

		.page-header {
			flex-direction: column;
			align-items: flex-start;
		}

		h1 {
			font-size: 2rem;
		}

		.table-container {
			overflow-x: auto;
		}

		.orders-table {
			min-width: 800px;
		}

		th,
		td {
			padding: 0.75rem;
			font-size: 0.8125rem;
		}
	}
</style>
