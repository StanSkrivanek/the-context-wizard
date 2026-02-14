<!-- src/routes/checkout/PersonalInfoStep.svelte -->
<script lang="ts">
	import { getWizardContext } from '$lib/wizard/wizard-context.svelte'
	import WizardField from '$lib/wizard/WizardField.svelte'
	import type { CheckoutData } from './wizard-config'

	const wizard = getWizardContext<CheckoutData>()
</script>

<div class="step-form">
	<WizardField name="email" label="Email Address" required>
		<input
			type="email"
			id="wizard-field-email"
			value={wizard.data.email}
			oninput={(e) => wizard.setField('email', e.currentTarget.value)}
			placeholder="you@example.com"
			autocomplete="email"
		/>
	</WizardField>

	<div class="field-row">
		<WizardField name="firstName" label="First Name" required>
			<input
				type="text"
				id="wizard-field-firstName"
				value={wizard.data.firstName}
				oninput={(e) => wizard.setField('firstName', e.currentTarget.value)}
				autocomplete="given-name"
			/>
		</WizardField>

		<WizardField name="lastName" label="Last Name" required>
			<input
				type="text"
				id="wizard-field-lastName"
				value={wizard.data.lastName}
				oninput={(e) => wizard.setField('lastName', e.currentTarget.value)}
				autocomplete="family-name"
			/>
		</WizardField>
	</div>

	<WizardField name="phone" label="Phone Number" hint="Optional - for delivery updates">
		<input
			type="tel"
			id="wizard-field-phone"
			value={wizard.data.phone}
			oninput={(e) => wizard.setField('phone', e.currentTarget.value)}
			placeholder="(555) 123-4567"
			autocomplete="tel"
		/>
	</WizardField>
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

	@media (max-width: 480px) {
		.field-row {
			grid-template-columns: 1fr;
		}
	}
</style>