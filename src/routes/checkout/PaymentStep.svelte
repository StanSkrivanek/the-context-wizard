<!-- src/routes/checkout/PaymentStep.svelte -->
<script lang="ts">
	import { getWizardContext } from '$lib/wizard/wizard-context.svelte';
	import WizardField from '$lib/wizard/WizardField.svelte';
	import type { CheckoutData } from './wizard-config';

	const wizard = getWizardContext<CheckoutData>();

	/**
	 * Formats a card number with spaces every 4 digits.
	 * Example: "4111111111111111" → "4111 1111 1111 1111"
	 */
	function formatCardNumber(value: string): string {
		// Remove all non-digit characters
		const digits = value.replace(/\D/g, '');

		// Add space every 4 digits
		const formatted = digits.replace(/(\d{4})(?=\d)/g, '$1 ');

		// Limit to 19 characters (16 digits + 3 spaces)
		return formatted.slice(0, 19);
	}

	/**
	 * Handles card number input with formatting.
	 */
	function handleCardNumberInput(e: Event): void {
		const input = e.currentTarget as HTMLInputElement;
		const formatted = formatCardNumber(input.value);
		wizard.setField('cardNumber', formatted);

		// Update the input value to show formatted version
		input.value = formatted;
	}

	/**
	 * Formats expiry date as MM/YY.
	 */
	function formatExpiry(value: string): string {
		// Remove all non-digit characters
		const digits = value.replace(/\D/g, '');

		// Add slash after 2 digits
		if (digits.length >= 2) {
			return digits.slice(0, 2) + '/' + digits.slice(2, 4);
		}

		return digits;
	}

	/**
	 * Handles expiry date input with formatting.
	 */
	function handleExpiryInput(e: Event): void {
		const input = e.currentTarget as HTMLInputElement;
		const formatted = formatExpiry(input.value);
		wizard.setField('expiry', formatted);

		// Update the input value to show formatted version
		input.value = formatted;
	}

	/**
	 * Restricts CVV input to digits only.
	 */
	function handleCvvInput(e: Event): void {
		const input = e.currentTarget as HTMLInputElement;
		// Remove non-digits and limit to 4 characters
		const digits = input.value.replace(/\D/g, '').slice(0, 4);
		wizard.setField('cvv', digits);
		input.value = digits;
	}

	/**
	 * Detects card type based on card number prefix.
	 */
	function getCardType(cardNumber: string): string {
		const digits = cardNumber.replace(/\s/g, '');

		if (/^4/.test(digits)) return 'Visa';
		if (/^5[1-5]/.test(digits)) return 'Mastercard';
		if (/^3[47]/.test(digits)) return 'American Express';
		if (/^6(?:011|5)/.test(digits)) return 'Discover';

		return '';
	}

	// Derive card type from current card number
	const cardType = $derived(getCardType(wizard.data.cardNumber));
</script>

<div class="step-form">
	<WizardField name="cardName" label="Name on Card" required>
		<input
			type="text"
			id="wizard-field-cardName"
			value={wizard.data.cardName}
			oninput={(e) => wizard.setField('cardName', e.currentTarget.value)}
			placeholder="John Doe"
			autocomplete="cc-name"
		/>
	</WizardField>

	<WizardField name="cardNumber" label="Card Number" required>
		<div class="card-input-wrapper">
			<input
				type="text"
				id="wizard-field-cardNumber"
				value={wizard.data.cardNumber}
				oninput={handleCardNumberInput}
				placeholder="4111 1111 1111 1111"
				autocomplete="cc-number"
				inputmode="numeric"
				maxlength={19}
			/>
			{#if cardType}
				<span class="card-type">{cardType}</span>
			{/if}
		</div>
	</WizardField>

	<div class="field-row">
		<WizardField name="expiry" label="Expiry Date" required>
			<input
				type="text"
				id="wizard-field-expiry"
				value={wizard.data.expiry}
				oninput={handleExpiryInput}
				placeholder="MM/YY"
				autocomplete="cc-exp"
				inputmode="numeric"
				maxlength={5}
			/>
		</WizardField>

		<WizardField name="cvv" label="CVV" required hint="3 or 4 digit security code">
			<input
				type="text"
				id="wizard-field-cvv"
				value={wizard.data.cvv}
				oninput={handleCvvInput}
				placeholder="123"
				autocomplete="cc-csc"
				inputmode="numeric"
				maxlength={4}
			/>
		</WizardField>
	</div>

	<div class="security-notice">
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
			<rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
			<circle cx="12" cy="16" r="1" />
			<path d="M7 11V7a5 5 0 0 1 10 0v4" />
		</svg>
		<span>Your payment information is encrypted and secure.</span>
	</div>
</div>

<style>
	.step-form {
		display: flex;
		flex-direction: column;
	}

	.field-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1rem;
	}

	.card-input-wrapper {
		position: relative;
	}

	.card-input-wrapper input {
		padding-right: 5rem;
	}

	.card-type {
		position: absolute;
		right: 0.75rem;
		top: 50%;
		transform: translateY(-50%);
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--color-foreground-muted, #64748b);
		background: var(--color-surface, #f1f5f9);
		padding: 0.25rem 0.5rem;
		border-radius: 4px;
	}

	.security-notice {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-top: 1rem;
		padding: 0.75rem 1rem;
		background-color: var(--color-success-bg, #f0fdf4);
		border-radius: 8px;
		color: var(--color-success, #16a34a);
		font-size: 0.8125rem;
	}

	.security-notice svg {
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
	}

	@media (max-width: 480px) {
		.field-row {
			grid-template-columns: 1fr;
		}
	}
</style>
