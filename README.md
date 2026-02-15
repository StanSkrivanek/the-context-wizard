# Svelte Wizard - Multi-Step Form Component

A production-ready, accessible multi-step form wizard demo built with **Svelte 5** and **SvelteKit**, showcasing advanced usage of the **Context API** with modern runes.

This project accompanies the article series **"Svelte 5 - Context API"** from [The Hackpile Chronicles](https://thehackpile.com) website.

## About This Demo

This demo showcases a complete checkout wizard implementation that demonstrates best practices for:

- **Context API with Svelte 5 Runes** - Using `$state`, `$derived`, and `$props` for reactive state management
- **Type-Safe Context** - Leveraging TypeScript generics for compile-time safety
- **Multi-Step Forms** - Progress tracking, validation, and step navigation
- **Persistence Layer** - SQLite database integration with libSQL
- **Modern Svelte 5 Patterns** - No legacy patterns (no `export let`, `$:`, slots, or `on:` directives)
- **Accessibility** - WCAG compliant with proper ARIA attributes and keyboard navigation

## Features

- **Modern Svelte 5** - Built with latest runes: `$state`, `$derived`, `$props`, and `$effect`
- **Fully Accessible** - WCAG compliant with keyboard navigation and screen reader support
- **Type-Safe** - Full TypeScript support with generics for complete type safety
- **Smart Validation** - Per-step validation with error handling and progress tracking
- **Customizable** - Flexible styling with CSS variables and full control over step components
- **Responsive** - Mobile-first design that works beautifully on all screen sizes
- **Database Persistence** - Order data stored in SQLite using @libsql/client
- **Production-Ready** - Complete with error handling, validation, and confirmation pages

## Quick Start

### Prerequisites

- Node.js 18+ or 24+
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/sv-wizard.git
cd sv-wizard

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The app will be available at `http://localhost:5173`

## Demo Pages

- **Landing Page** (`/`) - Feature showcase and introduction
- **Checkout Wizard** (`/checkout`) - Multi-step form with 4 steps:
  - Personal Information
  - Shipping Address
  - Payment Details
  - Review & Submit
- **Order Confirmation** (`/orders/[id]/confirmation`) - Individual order details
- **Orders List** (`/orders`) - Table view of all submitted orders

## Project Structure

```
sv-wizard/
├── src/
│   ├── app.css                    # Global styles
│   ├── app.d.ts                   # SvelteKit type definitions
│   ├── app.html                   # HTML template
│   ├── lib/
│   │   ├── assets/                # Static assets
│   │   ├── server/
│   │   │   └── orders.ts          # Database operations & order management
│   │   └── wizard/
│   │       ├── types.ts           # TypeScript type definitions
│   │       ├── wizard-context.svelte.ts  # Context API implementation
│   │       ├── Wizard.svelte      # Main wizard component
│   │       └── WizardField.svelte # Form field wrapper
│   └── routes/
│       ├── +layout.svelte         # Root layout
│       ├── +page.svelte           # Landing page
│       ├── (wizard)/              # Route group for wizard pages
│       │   ├── +layout.svelte     # Wizard layout
│       │   ├── checkout/
│       │   │   ├── +page.svelte   # Checkout page
│       │   │   ├── wizard-config.ts   # Step configuration
│       │   │   ├── PersonalInfoStep.svelte
│       │   │   ├── ShippingStep.svelte
│       │   │   ├── PaymentStep.svelte
│       │   │   └── ReviewStep.svelte
│       │   └── orders/
│       │       ├── +page.svelte   # Orders list
│       │       ├── +page.server.ts    # Orders list data loading
│       │       └── [id]/
│       │           └── confirmation/
│       │               ├── +page.svelte   # Confirmation page
│       │               └── +page.server.ts # Order data loading
│       └── api/
│           └── orders/
│               └── +server.ts     # Order creation API endpoint
├── static/
│   ├── robots.txt                 # Search engine directives
│   └── fonts/                     # Web fonts
├── data/
│   └── orders.db                  # SQLite database (auto-generated)
├── eslint.config.js               # ESLint configuration
├── svelte.config.js               # Svelte configuration
├── vite.config.ts                 # Vite configuration
├── tsconfig.json                  # TypeScript configuration
├── pnpm-workspace.yaml            # pnpm workspace configuration
└── package.json                   # Project dependencies
```

## Tech Stack

- **[Svelte 5](https://svelte.dev/)** - Latest version with modern runes
- **[SvelteKit 2](https://kit.svelte.dev/)** - Full-stack framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety throughout
- **[@libsql/client](https://github.com/libsql/libsql-client-ts)** - SQLite database client (just for DEMO purposes)
- **[Valibot](https://valibot.dev/)** - Schema validation library (~1KB)
- **[Lucide Svelte](https://lucide.dev/)** - Icon components
- **[ESLint](https://eslint.org/)** + **[Prettier](https://prettier.io/)** - Code quality tools

## Key Concepts Demonstrated

### Context API with Runes

The wizard uses Svelte 5's Context API to share state across components:

```typescript
// Creating context with a unique Symbol key
const WIZARD_CONTEXT = Symbol('wizard-context');

// Setting context with reactive state
const wizardState = createWizardContext(steps, initialData);
setContext(WIZARD_CONTEXT, wizardState);

// Getting context with type safety
const wizard = getContext<WizardContext<T>>(WIZARD_CONTEXT);
```

### Modern Runes Pattern

All state management uses Svelte 5 runes:

```typescript
// Reactive state
let currentStep = $state(0);

// Derived values
const isFirstStep = $derived(currentStep === 0);
const isLastStep = $derived(currentStep === steps.length - 1);

// Props with type safety
const props: Props = $props();
const data = $derived(props.data);
```

### Type-Safe Generics

The wizard component uses TypeScript generics for full type safety:

```svelte
<Wizard<CheckoutData> {steps} {initialData} onComplete={handleComplete}>
```

### Schema Validation with Valibot

Server-side validation uses Valibot for type-safe schema validation:

```typescript
const OrderPayloadSchema = v.object({
	email: v.pipe(v.string(), v.email()),
	zipCode: v.pipe(v.string(), v.regex(/^\d{5}(-\d{4})?$/)),
	cardNumber: v.pipe(
		v.string(),
		v.transform((val) => val.replace(/\s/g, '')),
		v.regex(/^\d{13,19}$/)
	)
});

const result = v.safeParse(OrderPayloadSchema, payload);
```

## Database

Orders are persisted to a local SQLite database at `data/orders.db`. The database is automatically created on first run.

### Schema

```sql
CREATE TABLE orders (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  email TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  phone TEXT,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  zip_code TEXT NOT NULL,
  country TEXT NOT NULL,
  card_name TEXT NOT NULL,
  card_last4 TEXT NOT NULL,
  expiry TEXT NOT NULL,
  save_info INTEGER NOT NULL,
  newsletter INTEGER NOT NULL
)
```

## Development

```bash
# Start dev server
pnpm dev

# Type checking
pnpm check

# Lint
pnpm lint

# Format code
pnpm format

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Article Series

This demo accompanies the **Svelte 5 - Context API** article series on **The Hackpile Chronicles**, which covers:

- Understanding Svelte 5's Context API
- Building reusable components with context
- Type-safe context patterns
- Best practices for state management
- Real-world multi-step form implementation

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/StanSkrivanek/the-context-wizard/issues).

## License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built as a companion demo for [The Hackpile Chronicles](https://thehackpile.com)
- Inspired by modern e-commerce checkout flows
- Uses the excellent [Lucide icons](https://lucide.dev/)

---

**Made with ❤️ using Svelte 5, SvelteKit, and TypeScript**
