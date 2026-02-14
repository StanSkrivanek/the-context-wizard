<!-- src/lib/wizard/WizardField.svelte -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getWizardContext } from './wizard-context.svelte';

	interface Props {
		/** Field name (must match a key in wizard data) */
		name: string;

		/** Display label */
		label: string;

		/** Whether field is required */
		required?: boolean;

		/** Help text shown below the input */
		hint?: string;

		/** Child content (the input element) */
		children: Snippet;
	}

	const props: Props = $props();

	const wizard = getWizardContext();

	// Check if this field has an error
	const error = $derived(wizard.errors[props.name]);
	const hasError = $derived(!!error);

	// Generate IDs for accessibility
	const inputId = $derived(`wizard-field-${props.name}`);
	const errorId = $derived(`wizard-error-${props.name}`);
	const hintId = $derived(`wizard-hint-${props.name}`);
</script>

<div class="wizard-field" class:has-error={hasError}>
	<label for={inputId} class="field-label">
		{props.label}
		{#if props.required}
			<span class="required-mark" aria-hidden="true">*</span>
		{/if}
	</label>

	<div class="field-input">
		{@render props.children()}
	</div>

	{#if props.hint && !hasError}
		<p id={hintId} class="field-hint">{props.hint}</p>
	{/if}

	{#if hasError}
		<p id={errorId} class="field-error" role="alert">{error}</p>
	{/if}
</div>

<style>
	.wizard-field {
		margin-bottom: 1.25rem;
	}

	.field-label {
		display: block;
		margin-bottom: 0.5rem;
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-foreground, #1e293b);
	}

	.required-mark {
		color: var(--color-error, #dc2626);
		margin-left: 0.25rem;
	}

	.field-input {
		/* Inputs should fill the container */
	}

	.field-input :global(input),
	.field-input :global(select),
	.field-input :global(textarea) {
		width: 100%;
		padding: 0.75rem 1rem;
		font-size: 0.9375rem;
		border: 1px solid var(--color-border, #e2e8f0);
		border-radius: 8px;
		background-color: white;
		box-sizing: border-box;
		transition:
			border-color 0.2s,
			box-shadow 0.2s;
	}

	.field-input :global(input:focus),
	.field-input :global(select:focus),
	.field-input :global(textarea:focus) {
		outline: none;
		border-color: var(--color-primary, #3b82f6);
		box-shadow: 0 0 0 3px var(--color-primary-ring, rgba(59, 130, 246, 0.2));
	}

	.has-error .field-input :global(input),
	.has-error .field-input :global(select),
	.has-error .field-input :global(textarea) {
		border-color: var(--color-error, #dc2626);
	}

	.has-error .field-input :global(input:focus),
	.has-error .field-input :global(select:focus),
	.has-error .field-input :global(textarea:focus) {
		box-shadow: 0 0 0 3px var(--color-error-ring, rgba(220, 38, 38, 0.2));
	}

	.field-hint {
		margin: 0.5rem 0 0;
		font-size: 0.8125rem;
		color: var(--color-foreground-muted, #64748b);
	}

	.field-error {
		margin: 0.5rem 0 0;
		font-size: 0.8125rem;
		color: var(--color-error, #dc2626);
	}
</style>
