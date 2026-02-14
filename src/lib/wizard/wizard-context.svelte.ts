// src/lib/wizard/wizard-context.svelte.ts

import { getContext, hasContext, setContext } from 'svelte';
import { SvelteSet } from 'svelte/reactivity';
import type { ValidationResult, WizardContext, WizardOptions } from './types';

/**
 * Symbol key for the wizard context.
 */
const WIZARD_KEY = Symbol('wizard');

/**
 * Creates and provides the wizard context.
 * Call this in your Wizard component.
 */
export function createWizardContext<T extends Record<string, unknown>>(
	options: WizardOptions<T>
): WizardContext<T> {
	const { steps, initialData, onComplete, allowSkipAhead = false } = options;

	// Validate that we have at least one step
	if (steps.length === 0) {
		throw new Error('Wizard must have at least one step');
	}

	// ─────────────────────────────────────────────────────────────
	// Core State
	// ─────────────────────────────────────────────────────────────

	// Form data accumulated across all steps
	let data = $state<T>({ ...initialData });

	// Current position in the wizard
	let currentStepIndex = $state(0);

	// Validation errors for the current step
	let errors = $state<Record<string, string>>({});

	// Track which steps have been visited
	let visitedSteps = new SvelteSet<number>([0]);

	// Track which steps have been completed (passed validation)
	let completedSteps = new SvelteSet<number>();

	// Submission state
	let isSubmitting = $state(false);

	// ─────────────────────────────────────────────────────────────
	// Derived State
	// ─────────────────────────────────────────────────────────────

	// Current step definition
	const currentStep = $derived(steps[currentStepIndex]);

	// Position checks
	const isFirstStep = $derived(currentStepIndex === 0);
	const isLastStep = $derived(currentStepIndex === steps.length - 1);

	// Navigation availability
	const canGoBack = $derived(currentStepIndex > 0);

	const canGoForward = $derived.by(() => {
		// Can't go forward from last step
		if (isLastStep) return false;

		// If skipping is allowed, always can go forward
		if (allowSkipAhead) return true;

		// Otherwise, current step must be completed
		return completedSteps.has(currentStepIndex);
	});

	// Progress percentage (0-100)
	const progress = $derived(Math.round(((currentStepIndex + 1) / steps.length) * 100));

	// Whether current step has no errors
	const isValid = $derived(Object.keys(errors).length === 0);

	// ─────────────────────────────────────────────────────────────
	// Validation
	// ─────────────────────────────────────────────────────────────

	/**
	 * Runs validation for the current step.
	 */
	function runValidation(): ValidationResult {
		const validator = currentStep.validate;

		// No validator means step is always valid
		if (!validator) {
			return { valid: true, errors: {} };
		}

		return validator(data as Record<string, unknown>);
	}

	// ─────────────────────────────────────────────────────────────
	// Context Object
	// ─────────────────────────────────────────────────────────────

	const context: WizardContext<T> = {
		// Reactive getters
		get data() {
			return data;
		},
		get currentStepIndex() {
			return currentStepIndex;
		},
		get currentStep() {
			return currentStep;
		},
		get steps() {
			return steps;
		},
		get errors() {
			return errors;
		},
		get isValid() {
			return isValid;
		},
		get isSubmitting() {
			return isSubmitting;
		},
		get canGoBack() {
			return canGoBack;
		},
		get canGoForward() {
			return canGoForward;
		},
		get isFirstStep() {
			return isFirstStep;
		},
		get isLastStep() {
			return isLastStep;
		},
		get progress() {
			return progress;
		},
		get visitedSteps() {
			return visitedSteps;
		},
		get completedSteps() {
			return completedSteps;
		},

		/**
		 * Updates a single field in the form data.
		 * Automatically clears any error for that field.
		 */
		setField(key, value) {
			data[key] = value;

			// Clear error when field is edited
			const fieldKey = key as string;
			if (errors[fieldKey]) {
				delete errors[fieldKey];
			}
		},

		/**
		 * Updates multiple fields at once.
		 */
		setFields(fields) {
			Object.assign(data, fields);

			// Clear errors for all changed fields
			for (const key of Object.keys(fields)) {
				if (errors[key]) {
					delete errors[key];
				}
			}
		},

		/**
		 * Validates the current step and updates errors.
		 */
		validate(): ValidationResult {
			const result = runValidation();
			errors = result.errors;
			return result;
		},

		/**
		 * Attempts to move to the next step.
		 * Validates current step first. Returns false if validation fails.
		 * On the last step, triggers onComplete callback.
		 */
		nextStep(): boolean {
			// Run validation
			const validation = this.validate();

			if (!validation.valid) {
				return false;
			}

			// Mark current step as completed
			completedSteps.add(currentStepIndex);

			// If this is the last step, we're done
			if (isLastStep) {
				this.submit();
				return true;
			}

			// Move to next step
			currentStepIndex++;
			visitedSteps.add(currentStepIndex);

			// Clear errors for the new step
			errors = {};

			return true;
		},

		/**
		 * Moves to the previous step.
		 * No validation required to go back.
		 */
		prevStep() {
			if (!canGoBack) return;

			currentStepIndex--;
			errors = {};
		},

		/**
		 * Jumps to a specific step by index.
		 * Going backward is always allowed.
		 * Going forward requires completed intermediate steps (unless allowSkipAhead).
		 */
		goToStep(index: number): boolean {
			// Validate index bounds
			if (index < 0 || index >= steps.length) {
				return false;
			}

			// Same step - no action needed
			if (index === currentStepIndex) {
				return true;
			}

			// Going backward is always allowed
			if (index < currentStepIndex) {
				currentStepIndex = index;
				errors = {};
				return true;
			}

			// Going forward - check permissions
			if (!allowSkipAhead) {
				// Must have completed all steps up to the target
				for (let i = currentStepIndex; i < index; i++) {
					if (!completedSteps.has(i)) {
						return false;
					}
				}
			}

			// Jump to the step
			currentStepIndex = index;
			visitedSteps.add(index);
			errors = {};

			return true;
		},

		/**
		 * Sets a validation error for a specific field.
		 */
		setError(field: string, message: string) {
			errors[field] = message;
		},

		/**
		 * Clears the error for a specific field.
		 */
		clearError(field: string) {
			delete errors[field];
		},

		/**
		 * Clears all validation errors.
		 */
		clearAllErrors() {
			errors = {};
		},

		/**
		 * Resets the wizard to its initial state.
		 */
		reset() {
			data = { ...initialData };
			currentStepIndex = 0;
			errors = {};
			visitedSteps = new SvelteSet<number>([0]);
			completedSteps = new SvelteSet<number>();
			isSubmitting = false;
		},

		/**
		 * Submits the wizard (called when completing the last step).
		 */
		async submit(): Promise<void> {
			if (!onComplete) return;

			isSubmitting = true;

			try {
				await onComplete(data);
			} finally {
				isSubmitting = false;
			}
		}
	};

	return setContext(WIZARD_KEY, context);
}

/**
 * Retrieves the wizard context.
 * Must be called from a component inside a Wizard.
 */
export function getWizardContext<T extends Record<string, unknown>>(): WizardContext<T> {
	if (!hasContext(WIZARD_KEY)) {
		throw new Error('Wizard context not found. ' + 'Ensure this component is inside a Wizard.');
	}
	return getContext(WIZARD_KEY);
}

/**
 * Checks if wizard context is available.
 */
export function hasWizardContext(): boolean {
	return hasContext(WIZARD_KEY);
}
