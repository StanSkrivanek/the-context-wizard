<script lang="ts">
	import { page } from '$app/stores';
	
	let { children } = $props();
</script>

<div class="wizard-layout">
	<nav class="wizard-nav">
		<div class="nav-container">
			<a href="/" class="nav-brand">Svelte Wizard</a>
			<div class="nav-links">
				<a 
					href="/checkout" 
					class:active={$page.url.pathname.startsWith('/checkout')}
				>
					Checkout
				</a>
				<a 
					href="/orders" 
					class:active={$page.url.pathname.startsWith('/orders')}
				>
					Orders
				</a>
			</div>
		</div>
	</nav>
	
	<div class="wizard-content">
		{@render children()}
	</div>
</div>

<style>
	.wizard-layout {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.wizard-nav {
		background-color: var(--color-secondary);
		color: white;
		padding: 1rem 0;
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
	}

	.nav-container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 2rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.nav-brand {
		font-size: 1.5rem;
		font-weight: 600;
		color: white;
		text-decoration: none;
		transition: opacity 0.2s;
	}

	.nav-brand:hover {
		opacity: 0.8;
	}

	.nav-links {
		display: flex;
		gap: 2rem;
	}

	.nav-links a {
		color: white;
		text-decoration: none;
		padding: 0.5rem 1rem;
		border-radius: 0.375rem;
		transition: background-color 0.2s;
		font-weight: 500;
	}

	.nav-links a:hover {
		background-color: rgba(255, 255, 255, 0.1);
	}

	.nav-links a.active {
		background-color: var(--color-primary);
	}

	.wizard-content {
		flex: 1;
		width: 100%;
	}
</style>
