<script lang="ts">
	import type { StoredOrder } from '$lib/server/orders';
	import type { PageData } from './$types';

	type Props = { data: PageData };
	const props: Props = $props();

	// Derive order for cleaner template syntax
	const order: StoredOrder = $derived(props.data.order);

	const placedAt = $derived(
		new Date(order.createdAt).toLocaleString('en-US', {
			dateStyle: 'medium',
			timeStyle: 'short'
		})
	);
</script>

<svelte:head>
	<title>Order Confirmation | YourStore</title>
</svelte:head>

<main class="confirmation-page">
	<section class="hero">
		<p class="eyebrow">Order confirmed</p>
		<h1>Thanks, {order.customer.firstName}!</h1>
		<p class="subtitle">
			Your order <span class="order-id">#{order.id}</span> was placed on {placedAt}.
		</p>
	</section>

	<section class="summary-card">
		<header>
			<h2>Order summary</h2>
			<p class="muted">We are preparing your items and will email a shipping update soon.</p>
		</header>

		<div class="summary-grid">
			<div>
				<h3>Contact</h3>
				<p>{order.customer.firstName} {order.customer.lastName}</p>
				<p>{order.customer.email}</p>
				{#if order.customer.phone}
					<p>{order.customer.phone}</p>
				{/if}
			</div>

			<div>
				<h3>Ship to</h3>
				<address>
					{order.shipping.address}<br />
					{order.shipping.city}, {order.shipping.state}
					{order.shipping.zipCode}<br />
					{order.shipping.country}
				</address>
			</div>

			<div>
				<h3>Payment</h3>
				<p>Card ending in {order.payment.last4}</p>
				<p>Name on card: {order.payment.cardName}</p>
				<p>Expiry: {order.payment.expiry}</p>
			</div>

			<div>
				<h3>Preferences</h3>
				<p>
					{order.preferences.saveInfo ? 'Save my info is on' : 'Save my info is off'}
				</p>
				<p>
					{order.preferences.newsletter ? 'Subscribed to newsletter' : 'Not subscribed'}
				</p>
			</div>
		</div>
	</section>

	<section class="actions">
		<a href="/" class="btn btn-primary">← Back to Home</a>
		<a href="/orders" class="btn btn-secondary">View All Orders</a>
	</section>
</main>

<style>
	:global(body) {
		background: #f5f0e8;
	}

	.confirmation-page {
		min-height: 100vh;
		padding: 3rem 1.5rem 4rem;
		color: #1f2937;
		background:
			radial-gradient(1200px 800px at 10% -20%, #fef3c7 0%, transparent 60%),
			radial-gradient(900px 600px at 90% 0%, #e0f2fe 0%, transparent 55%),
			linear-gradient(180deg, #f5f0e8 0%, #f8fafc 60%, #ffffff 100%);
		/* font-family: 'Iowan Old Style', 'Palatino', 'Times New Roman', serif; */
	}

	.hero {
		max-width: 780px;
		margin: 0 auto 2.5rem;
		text-align: center;
	}

	.eyebrow {
		text-transform: uppercase;
		letter-spacing: 0.18em;
		font-size: 0.7rem;
		font-weight: 700;
		color: #9a3412;
		margin-bottom: 0.75rem;
	}

	h1 {
		margin: 0 0 0.5rem;
		font-size: clamp(2rem, 3vw, 2.75rem);
		color: #111827;
	}

	.subtitle {
		margin: 0;
		font-size: 1.05rem;
		color: #374151;
	}

	.order-id {
		display: inline-block;
		padding: 0.1rem 0.5rem;
		border-radius: 999px;
		background: #111827;
		color: #f9fafb;
		font-size: 0.95rem;
	}

	.summary-card {
		max-width: 900px;
		margin: 0 auto;
		padding: 2rem;
		border-radius: 24px;
		background: rgba(255, 255, 255, 0.92);
		box-shadow: 0 20px 60px rgba(15, 23, 42, 0.12);
		backdrop-filter: blur(6px);
	}

	.summary-card header {
		margin-bottom: 1.5rem;
	}

	h2 {
		margin: 0 0 0.35rem;
		font-size: 1.4rem;
		color: #111827;
	}

	.muted {
		margin: 0;
		color: #6b7280;
		font-size: 0.95rem;
	}

	.summary-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		gap: 1.5rem;
	}

	h3 {
		margin: 0 0 0.5rem;
		font-size: 1rem;
		color: #9a3412;
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}

	address {
		font-style: normal;
	}

	p {
		margin: 0 0 0.35rem;
	}

	.actions {
		max-width: 900px;
		margin: 2rem auto 0;
		display: flex;
		gap: 1rem;
		justify-content: center;
		flex-wrap: wrap;
	}

	.btn {
		padding: 0.875rem 2rem;
		font-size: 1rem;
		font-weight: 600;
		border-radius: 12px;
		text-decoration: none;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		transition: all 0.3s;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
	}

	.btn-primary {
		background: linear-gradient(135deg, #111827 0%, #374151 100%);
		color: white;
		box-shadow:
			0 4px 12px rgba(17, 24, 39, 0.3),
			0 1px 3px rgba(0, 0, 0, 0.1);
	}

	.btn-primary:hover {
		transform: translateY(-2px);
		box-shadow:
			0 6px 20px rgba(17, 24, 39, 0.4),
			0 2px 5px rgba(0, 0, 0, 0.1);
	}

	.btn-secondary {
		background: white;
		color: #111827;
		border: 2px solid #e5e7eb;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
	}

	.btn-secondary:hover {
		background: #f9fafb;
		border-color: #d1d5db;
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
	}

	@media (max-width: 600px) {
		.confirmation-page {
			padding: 2rem 1rem 3rem;
		}

		.summary-card {
			padding: 1.5rem;
		}
	}
</style>
