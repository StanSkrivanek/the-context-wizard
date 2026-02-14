// src/lib/wizard/types.ts

/**
 * Defines a single step in the wizard.
 */
export interface WizardStep {
	/** Unique identifier for this step */
	id: string;

	/** Display label shown in progress indicator */
	label: string;

	/** Optional description shown below the label */
	description?: string;

	/**
	 * Validation function for this step.
	 * Receives all wizard data and returns validation result.
	 */
	validate?: (data: Record<string, unknown>) => ValidationResult;

	/** Whether this step can be skipped */
	optional?: boolean;
}

/**
 * Result of validating a step.
 */
export interface ValidationResult {
	/** Whether validation passed */
	valid: boolean;

	/** Map of field names to error messages */
	errors: Record<string, string>;
}

/**
 * The public API of the wizard context.
 */
export interface WizardContext<T extends Record<string, unknown> = Record<string, unknown>> {
	// Current state
	readonly data: T;
	readonly currentStepIndex: number;
	readonly currentStep: WizardStep;
	readonly steps: readonly WizardStep[];
	readonly errors: Record<string, string>;

	// Validation state
	readonly isValid: boolean;
	readonly isSubmitting: boolean;

	// Navigation state
	readonly canGoBack: boolean;
	readonly canGoForward: boolean;
	readonly isFirstStep: boolean;
	readonly isLastStep: boolean;

	// Progress
	readonly progress: number;
	readonly visitedSteps: ReadonlySet<number>;
	readonly completedSteps: ReadonlySet<number>;

	// Data operations
	setField<K extends keyof T>(key: K, value: T[K]): void;
	setFields(fields: Partial<T>): void;

	// Navigation operations
	nextStep(): boolean;
	prevStep(): void;
	goToStep(index: number): boolean;

	// Validation operations
	validate(): ValidationResult;
	setError(field: string, message: string): void;
	clearError(field: string): void;
	clearAllErrors(): void;

	// Wizard operations
	reset(): void;
	submit(): Promise<void>;
}

/**
 * Configuration for creating a wizard.
 */
export interface WizardOptions<T extends Record<string, unknown>> {
	/** Step definitions */
	steps: WizardStep[];

	/** Initial form data */
	initialData: T;

	/** Called when wizard completes successfully */
	onComplete?: (data: T) => void | Promise<void>;

	/** Allow jumping to unvisited steps */
	allowSkipAhead?: boolean;
}
