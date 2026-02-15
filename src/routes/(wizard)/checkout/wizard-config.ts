// src/routes/checkout/wizard-config.ts

import type { WizardStep } from '$lib/wizard/types';

/**
 * Shape of the checkout form data.
 */
export type CheckoutData = {
	// Personal info
	email: string;
	firstName: string;
	lastName: string;
	phone: string;

	// Shipping address
	address: string;
	city: string;
	state: string;
	zipCode: string;
	country: string;

	// Payment
	cardName: string;
	cardNumber: string;
	expiry: string;
	cvv: string;

	// Preferences
	saveInfo: boolean;
	newsletter: boolean;
}

/**
 * Initial empty state for the form.
 */
export const initialData: CheckoutData = {
	email: '',
	firstName: '',
	lastName: '',
	phone: '',
	address: '',
	city: '',
	state: '',
	zipCode: '',
	country: 'US',
	cardName: '',
	cardNumber: '',
	expiry: '',
	cvv: '',
	saveInfo: false,
	newsletter: false
};

/**
 * Email validation regex.
 */
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Step definitions with validation.
 */
export const steps: WizardStep[] = [
	{
		id: 'personal',
		label: 'Personal Info',
		description: 'Tell us about yourself',
		validate: (data) => {
			const errors: Record<string, string> = {};

			if (!data.email) {
				errors.email = 'Email is required';
			} else if (!emailRegex.test(data.email as string)) {
				errors.email = 'Please enter a valid email';
			}

			if (!data.firstName) {
				errors.firstName = 'First name is required';
			}

			if (!data.lastName) {
				errors.lastName = 'Last name is required';
			}

			return {
				valid: Object.keys(errors).length === 0,
				errors
			};
		}
	},
	{
		id: 'shipping',
		label: 'Shipping',
		description: 'Where should we send your order?',
		validate: (data) => {
			const errors: Record<string, string> = {};

			if (!data.address) {
				errors.address = 'Address is required';
			}

			if (!data.city) {
				errors.city = 'City is required';
			}

			if (!data.state) {
				errors.state = 'State is required';
			}

			if (!data.zipCode) {
				errors.zipCode = 'ZIP code is required';
			} else if (!/^\d{5}(-\d{4})?$/.test(data.zipCode as string)) {
				errors.zipCode = 'Please enter a valid ZIP code';
			}

			return {
				valid: Object.keys(errors).length === 0,
				errors
			};
		}
	},
	{
		id: 'payment',
		label: 'Payment',
		description: 'Enter your payment details',
		validate: (data) => {
			const errors: Record<string, string> = {};

			if (!data.cardName) {
				errors.cardName = 'Name on card is required';
			}

			if (!data.cardNumber) {
				errors.cardNumber = 'Card number is required';
			} else {
				// Basic card number validation (remove spaces)
				const cardNum = (data.cardNumber as string).replace(/\s/g, '');
				if (!/^\d{13,19}$/.test(cardNum)) {
					errors.cardNumber = 'Please enter a valid card number';
				}
			}

			if (!data.expiry) {
				errors.expiry = 'Expiry date is required';
			} else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(data.expiry as string)) {
				errors.expiry = 'Use MM/YY format';
			}

			if (!data.cvv) {
				errors.cvv = 'CVV is required';
			} else if (!/^\d{3,4}$/.test(data.cvv as string)) {
				errors.cvv = 'CVV must be 3-4 digits';
			}

			return {
				valid: Object.keys(errors).length === 0,
				errors
			};
		}
	},
	{
		id: 'review',
		label: 'Review',
		description: 'Confirm your order details'
		// No validation - just review
	}
];
