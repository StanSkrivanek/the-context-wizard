<!-- src/lib/wizard/Wizard.svelte -->
<script lang="ts" generics="T extends Record<string, unknown>">
	import type { Snippet } from 'svelte';
	import type { WizardStep } from './types';
	import { createWizardContext } from './wizard-context.svelte';

	interface Props {
		/** Step definitions */
		steps: WizardStep[];

		/** Initial form data */
		initialData: T;

		/** Called when wizard completes */
		onComplete?: (data: T) => void | Promise<void>;

		/** Allow jumping ahead to unvisited steps */
		allowSkipAhead?: boolean;

		/** Child content (step components) */
		children: Snippet;
	}

	const props: Props = $props();

	// Create the wizard context
	const wizard = createWizardContext({
		steps: props.steps,
		initialData: props.initialData,
		onComplete: props.onComplete,
		allowSkipAhead: props.allowSkipAhead ?? false
	});
</script>

<div class="wizard">
	<!-- Progress Bar -->
	<div
		class="wizard-progress"
		role="progressbar"
		aria-valuenow={wizard.progress}
		aria-valuemin="0"
		aria-valuemax="100"
	>
		<div class="progress-fill" style="width: {wizard.progress}%"></div>
	</div>

	<!-- Step Indicators -->
	<nav class="wizard-steps" aria-label="Form progress">
		<ol class="step-list">
			{#each wizard.steps as step, index}
				{@const isActive = index === wizard.currentStepIndex}
				{@const isCompleted = wizard.completedSteps.has(index)}
				{@const isVisited = wizard.visitedSteps.has(index)}
				{@const isClickable = isVisited || (props.allowSkipAhead ?? false)}

				<li class="step-item">
					<button
						type="button"
						class="step-button"
						class:active={isActive}
						class:completed={isCompleted}
						class:visited={isVisited}
						disabled={!isClickable}
						onclick={() => wizard.goToStep(index)}
						aria-current={isActive ? 'step' : undefined}
					>
						<span class="step-indicator">
							{#if isCompleted}
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="3"
									aria-hidden="true"
								>
									<polyline points="20 6 9 17 4 12" />
								</svg>
							{:else}
								{index + 1}
							{/if}
						</span>
						<span class="step-label">{step.label}</span>
					</button>

					{#if index < wizard.steps.length - 1}
						<div class="step-connector" class:completed={isCompleted}></div>
					{/if}
				</li>
			{/each}
		</ol>
	</nav>

	<!-- Current Step Content -->
	<div class="wizard-content">
		<header class="step-header">
			<h2>{wizard.currentStep.label}</h2>
			{#if wizard.currentStep.description}
				<p>{wizard.currentStep.description}</p>
			{/if}
		</header>

		<div class="step-body">
			{@render props.children()}
		</div>
	</div>

	<!-- Navigation Buttons -->
	<footer class="wizard-footer">
		<button
			type="button"
			class="btn btn-secondary"
			onclick={() => wizard.prevStep()}
			disabled={wizard.isFirstStep || wizard.isSubmitting}
		>
			Back
		</button>

		<button
			type="button"
			class="btn btn-primary"
			onclick={() => wizard.nextStep()}
			disabled={wizard.isSubmitting}
		>
			{#if wizard.isSubmitting}
				<span class="spinner"></span>
				Processing...
			{:else if wizard.isLastStep}
				Complete
			{:else}
				Continue
			{/if}
		</button>
	</footer>
</div>

<style>
	.wizard {
		max-width: 600px;
		margin: 0 auto;
	}

	/* Progress Bar */
	.wizard-progress {
		height: 4px;
		background-color: var(--color-border, #e2e8f0);
		border-radius: 2px;
		overflow: hidden;
		margin-bottom: 2rem;
	}

	.progress-fill {
		height: 100%;
		background-color: var(--color-primary, #3b82f6);
		transition: width 0.3s ease;
	}

	/* Step Indicators */
	.wizard-steps {
		margin-bottom: 2rem;
	}

	.step-list {
		display: flex;
		justify-content: center;
		align-items: flex-start;
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.step-item {
		display: flex;
		align-items: center;
	}

	.step-button {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem;
		border: none;
		background: transparent;
		cursor: pointer;
		transition: opacity 0.2s;
	}

	.step-button:disabled {
		cursor: not-allowed;
		opacity: 0.5;
	}

	.step-button:not(:disabled):hover .step-indicator {
		transform: scale(1.1);
	}

	.step-indicator {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		background-color: var(--color-surface, #f1f5f9);
		color: var(--color-foreground-muted, #64748b);
		font-weight: 600;
		font-size: 0.875rem;
		transition: all 0.2s;
	}

	.step-button.active .step-indicator {
		background-color: var(--color-primary, #3b82f6);
		color: white;
	}

	.step-button.completed .step-indicator {
		background-color: var(--color-success, #16a34a);
		color: white;
	}

	.step-indicator svg {
		width: 20px;
		height: 20px;
	}

	.step-label {
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--color-foreground-muted, #64748b);
		white-space: nowrap;
	}

	.step-button.active .step-label {
		color: var(--color-foreground, #1e293b);
	}

	.step-connector {
		width: 40px;
		height: 2px;
		background-color: var(--color-border, #e2e8f0);
		margin: 0 0.5rem;
		margin-bottom: 1.5rem;
		transition: background-color 0.2s;
	}

	.step-connector.completed {
		background-color: var(--color-success, #16a34a);
	}

	/* Content Area */
	.wizard-content {
		background-color: var(--color-surface, #f8fafc);
		border-radius: 12px;
		padding: 2rem;
		margin-bottom: 1.5rem;
	}

	.step-header {
		margin-bottom: 1.5rem;
		text-align: center;
	}

	.step-header h2 {
		margin: 0 0 0.5rem;
		font-size: 1.25rem;
		font-weight: 600;
		color: var(--color-primary, #1e293b);
	}

	.step-header p {
		margin: 0;
		color: var(--color-foreground-muted, #64748b);
		font-size: 0.9375rem;
	}

	.step-body {
		/* Step content styles are handled by step components */
	}

	/* Footer Navigation */
	.wizard-footer {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
	}

	.btn {
		padding: 0.75rem 1.5rem;
		font-size: 0.9375rem;
		font-weight: 500;
		border-radius: 8px;
		cursor: pointer;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		transition: all 0.2s;
	}

	.btn:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}

	.btn-primary {
		background-color: var(--color-primary, #3b82f6);
		color: white;
		border: none;
	}

	.btn-primary:hover:not(:disabled) {
		background-color: var(--color-primary-hover, #2563eb);
	}

	.btn-secondary {
		background-color: transparent;
		color: var(--color-foreground, #1e293b);
		border: 1px solid var(--color-border, #e2e8f0);
	}

	.btn-secondary:hover:not(:disabled) {
		background-color: var(--color-surface, #f1f5f9);
	}

	.spinner {
		width: 16px;
		height: 16px;
		border: 2px solid rgba(255, 255, 255, 0.3);
		border-top-color: white;
		border-radius: 50%;
		animation: spin 0.8s linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	/* Responsive adjustments */
	@media (max-width: 480px) {
		.wizard-content {
			padding: 1.25rem;
		}

		.step-label {
			display: none;
		}

		.step-connector {
			margin-bottom: 0;
		}
	}
</style>
