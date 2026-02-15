<!-- src/routes/checkout/ReviewStep.svelte -->
<script lang="ts">
	import { getWizardContext } from '$lib/wizard/wizard-context.svelte'
	import type { CheckoutData } from './wizard-config'

	const wizard = getWizardContext<CheckoutData>()

	// Mask card number for display
	const maskedCard = $derived.by(() => {
		if (!wizard.data.cardNumber) return ''
		const digits = wizard.data.cardNumber.replace(/\s/g, '')
		return '•••• •••• •••• ' + digits.slice(-4)
	})

	// Format country for display
	const countryDisplay = $derived(wizard.data.country === 'US' ? 'United States' : 'Canada')
</script>

<div class="review-step">
	<section class="review-section">
		<header class="section-header">
			<h3>Personal Information</h3>
			<button type="button" class="edit-btn" onclick={() => wizard.goToStep(0)}> Edit </button>
		</header>
		<dl class="review-list">
			<div>
				<dt>Name</dt>
				<dd>{wizard.data.firstName} {wizard.data.lastName}</dd>
			</div>
			<div>
				<dt>Email</dt>
				<dd>{wizard.data.email}</dd>
			</div>
			{#if wizard.data.phone}
				<div>
					<dt>Phone</dt>
					<dd>{wizard.data.phone}</dd>
				</div>
			{/if}
		</dl>
	</section>

	<section class="review-section">
		<header class="section-header">
			<h3>Shipping Address</h3>
			<button type="button" class="edit-btn" onclick={() => wizard.goToStep(1)}> Edit </button>
		</header>
		<address class="shipping-address">
			{wizard.data.address}<br />
			{wizard.data.city}, {wizard.data.state}
			{wizard.data.zipCode}<br />
			{countryDisplay}
		</address>
	</section>

	<section class="review-section">
		<header class="section-header">
			<h3>Payment Method</h3>
			<button type="button" class="edit-btn" onclick={() => wizard.goToStep(2)}> Edit </button>
		</header>
		<dl class="review-list">
			<div>
				<dt>Card</dt>
				<dd>{maskedCard}</dd>
			</div>
			<div>
				<dt>Name on Card</dt>
				<dd>{wizard.data.cardName}</dd>
			</div>
		</dl>
	</section>

	<div class="preferences">
		<label class="checkbox-label">
			<input
				type="checkbox"
				checked={wizard.data.saveInfo}
				onchange={(e) => wizard.setField('saveInfo', e.currentTarget.checked)}
			/>
			<span>Save my information for faster checkout next time</span>
		</label>

		<label class="checkbox-label">
			<input
				type="checkbox"
				checked={wizard.data.newsletter}
				onchange={(e) => wizard.setField('newsletter', e.currentTarget.checked)}
			/>
			<span>Subscribe to our newsletter for updates and offers</span>
		</label>
	</div>
</div>

<style>
	.review-step {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.review-section {
		padding: 1rem;
		background: white;
		border-radius: 8px;
		border: 1px solid var(--color-border, #e2e8f0);
	}

	.section-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.75rem;
	}

	.section-header h3 {
		margin: 0;
		font-size: 0.9375rem;
		font-weight: 600;
	}

	.edit-btn {
		padding: 0.25rem 0.75rem;
		font-size: 0.8125rem;
		color: var(--color-primary, #3b82f6);
		background: transparent;
		border: 1px solid var(--color-primary, #3b82f6);
		border-radius: 4px;
		cursor: pointer;
		transition: all 0.2s;
	}

	.edit-btn:hover {
		background: var(--color-primary, #3b82f6);
		color: white;
	}

	.review-list {
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.review-list > div {
		display: flex;
		gap: 1rem;
	}

	.review-list dt {
		width: 100px;
		color: var(--color-foreground-muted, #64748b);
		font-size: 0.875rem;
	}

	.review-list dd {
		margin: 0;
		font-size: 0.875rem;
	}

	.shipping-address {
		font-style: normal;
		font-size: 0.875rem;
		line-height: 1.6;
	}

	.preferences {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		padding-top: 0.5rem;
	}

	.checkbox-label {
		display: flex;
		align-items: flex-start;
		gap: 0.625rem;
		font-size: 0.875rem;
		cursor: pointer;
	}

	.checkbox-label input {
		margin-top: 0.125rem;
	}
</style>