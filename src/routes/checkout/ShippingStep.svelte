<!-- src/routes/checkout/ShippingStep.svelte -->
<script lang="ts">
	import { getWizardContext } from '$lib/wizard/wizard-context.svelte'
	import WizardField from '$lib/wizard/WizardField.svelte'
	import type { CheckoutData } from './wizard-config'

	const wizard = getWizardContext<CheckoutData>()

	interface StateOption {
		value: string
		label: string
	}

	const states: StateOption[] = [
		{ value: '', label: 'Select state' },
		{ value: 'AL', label: 'Alabama' },
		{ value: 'AK', label: 'Alaska' },
		{ value: 'AZ', label: 'Arizona' },
		{ value: 'AR', label: 'Arkansas' },
		{ value: 'CA', label: 'California' },
		{ value: 'CO', label: 'Colorado' },
		{ value: 'CT', label: 'Connecticut' },
		{ value: 'DE', label: 'Delaware' },
		{ value: 'FL', label: 'Florida' },
		{ value: 'GA', label: 'Georgia' },
		{ value: 'HI', label: 'Hawaii' },
		{ value: 'ID', label: 'Idaho' },
		{ value: 'IL', label: 'Illinois' },
		{ value: 'IN', label: 'Indiana' },
		{ value: 'IA', label: 'Iowa' },
		{ value: 'KS', label: 'Kansas' },
		{ value: 'KY', label: 'Kentucky' },
		{ value: 'LA', label: 'Louisiana' },
		{ value: 'ME', label: 'Maine' },
		{ value: 'MD', label: 'Maryland' },
		{ value: 'MA', label: 'Massachusetts' },
		{ value: 'MI', label: 'Michigan' },
		{ value: 'MN', label: 'Minnesota' },
		{ value: 'MS', label: 'Mississippi' },
		{ value: 'MO', label: 'Missouri' },
		{ value: 'MT', label: 'Montana' },
		{ value: 'NE', label: 'Nebraska' },
		{ value: 'NV', label: 'Nevada' },
		{ value: 'NH', label: 'New Hampshire' },
		{ value: 'NJ', label: 'New Jersey' },
		{ value: 'NM', label: 'New Mexico' },
		{ value: 'NY', label: 'New York' },
		{ value: 'NC', label: 'North Carolina' },
		{ value: 'ND', label: 'North Dakota' },
		{ value: 'OH', label: 'Ohio' },
		{ value: 'OK', label: 'Oklahoma' },
		{ value: 'OR', label: 'Oregon' },
		{ value: 'PA', label: 'Pennsylvania' },
		{ value: 'RI', label: 'Rhode Island' },
		{ value: 'SC', label: 'South Carolina' },
		{ value: 'SD', label: 'South Dakota' },
		{ value: 'TN', label: 'Tennessee' },
		{ value: 'TX', label: 'Texas' },
		{ value: 'UT', label: 'Utah' },
		{ value: 'VT', label: 'Vermont' },
		{ value: 'VA', label: 'Virginia' },
		{ value: 'WA', label: 'Washington' },
		{ value: 'WV', label: 'West Virginia' },
		{ value: 'WI', label: 'Wisconsin' },
		{ value: 'WY', label: 'Wyoming' }
	]
</script>

<div class="step-form">
	<WizardField name="address" label="Street Address" required>
		<input
			type="text"
			id="wizard-field-address"
			value={wizard.data.address}
			oninput={(e) => wizard.setField('address', e.currentTarget.value)}
			placeholder="123 Main St"
			autocomplete="street-address"
		/>
	</WizardField>

	<div class="field-row">
		<WizardField name="city" label="City" required>
			<input
				type="text"
				id="wizard-field-city"
				value={wizard.data.city}
				oninput={(e) => wizard.setField('city', e.currentTarget.value)}
				autocomplete="address-level2"
			/>
		</WizardField>

		<WizardField name="state" label="State" required>
			<select
				id="wizard-field-state"
				value={wizard.data.state}
				onchange={(e) => wizard.setField('state', e.currentTarget.value)}
				autocomplete="address-level1"
			>
				{#each states as state}
					<option value={state.value}>{state.label}</option>
				{/each}
			</select>
		</WizardField>
	</div>

	<div class="field-row">
		<WizardField name="zipCode" label="ZIP Code" required>
			<input
				type="text"
				id="wizard-field-zipCode"
				value={wizard.data.zipCode}
				oninput={(e) => wizard.setField('zipCode', e.currentTarget.value)}
				placeholder="12345"
				autocomplete="postal-code"
			/>
		</WizardField>

		<WizardField name="country" label="Country">
			<select
				id="wizard-field-country"
				value={wizard.data.country}
				onchange={(e) => wizard.setField('country', e.currentTarget.value)}
				autocomplete="country"
			>
				<option value="US">United States</option>
				<option value="CA">Canada</option>
			</select>
		</WizardField>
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

	@media (max-width: 480px) {
		.field-row {
			grid-template-columns: 1fr;
		}
	}
</style>