<!-- src/routes/checkout/+page.svelte -->
<script lang="ts">
	import { goto } from '$app/navigation'
	import Wizard from '$lib/wizard/Wizard.svelte'
	import { getWizardContext } from '$lib/wizard/wizard-context.svelte'
	import { steps, initialData, type CheckoutData } from './wizard-config'

	import PersonalInfoStep from './PersonalInfoStep.svelte'
	import ShippingStep from './ShippingStep.svelte'
	import PaymentStep from './PaymentStep.svelte'
	import ReviewStep from './ReviewStep.svelte'

	/**
	 * Handles form submission when wizard completes.
	 */
	async function handleComplete(data: CheckoutData): Promise<void> {
		// Submit order to your backend
		const response = await fetch('/api/orders', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(data)
		})
        console.log('Order submission response:', response)
		if (!response.ok) {
			throw new Error('Failed to create order')
		}

		const order = (await response.json()) as { id: string }
		console.log('[handleComplete] order:', order)

		// Redirect to confirmation page
		await goto(`/orders/${order.id}/confirmation`)
	}
</script>

<svelte:head>
	<title>Checkout | YourStore</title>
</svelte:head>

<main class="checkout-page">
	<h1>Checkout</h1>

	<Wizard {steps} {initialData} onComplete={handleComplete}>
		{#snippet children()}
			{@const wizard = getWizardContext<CheckoutData>()}

			{#if wizard.currentStep.id === 'personal'}
				<PersonalInfoStep />
			{:else if wizard.currentStep.id === 'shipping'}
				<ShippingStep />
			{:else if wizard.currentStep.id === 'payment'}
				<PaymentStep />
			{:else if wizard.currentStep.id === 'review'}
				<ReviewStep />
			{/if}
		{/snippet}
	</Wizard>
</main>

<style>
	.checkout-page {
		max-width: 700px;
		margin: 0 auto;
		padding: 2rem;
	}

	h1 {
		text-align: center;
		margin-bottom: 2rem;
		font-size: 1.75rem;
	}
</style>