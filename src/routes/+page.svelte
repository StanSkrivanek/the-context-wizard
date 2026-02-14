<script lang="ts">
	import { goto } from '$app/navigation';
	import {
		Target,
		Accessibility,
		Shield,
		CheckCircle2,
		Palette,
		Smartphone,
		Heart,
		Sparkles
	} from 'lucide-svelte';

	async function startDemo() {
		await goto('/checkout');
	}
</script>

<svelte:head>
	<title>Svelte Wizard - Multi-Step Form Component</title>
	<meta
		name="description"
		content="A production-ready, accessible multi-step form wizard built with Svelte 5 and modern runes."
	/>
</svelte:head>

<main class="landing-page">
	<section class="hero">
		<div class="hero-content">
			<h1 class="hero-title">
				<span class="gradient-text">Svelte Wizard</span>
			</h1>
			<p class="hero-subtitle">
				A production-ready, accessible multi-step form component built with Svelte 5
			</p>

			<div class="cta-group">
				<button class="btn btn-primary" onclick={startDemo}> Try Live Demo </button>
				<a
					href="https://github.com/yourusername/sv-wizard"
					class="btn btn-secondary"
					target="_blank"
					rel="noopener noreferrer"
				>
					View on GitHub
				</a>
			</div>

			<div class="tech-badges">
				<span class="badge">Svelte 5</span>
				<span class="badge">TypeScript</span>
				<span class="badge">Fully Accessible</span>
				<span class="badge">Type-Safe</span>
			</div>
		</div>
	</section>

	<section class="features">
		<h2><Sparkles class="sparkles-icon" /> Features</h2>
		<div class="features-grid">
			<div class="feature-card">
				<div class="feature-icon">
					<Target />
				</div>
				<h3>Modern Svelte 5</h3>
				<p>Built with latest runes: $state, $derived, $props, and $effect for optimal reactivity</p>
			</div>

			<div class="feature-card">
				<div class="feature-icon">
					<Accessibility />
				</div>
				<h3>Fully Accessible</h3>
				<p>
					WCAG compliant with proper ARIA attributes, keyboard navigation, and screen reader support
				</p>
			</div>

			<div class="feature-card">
				<div class="feature-icon">
					<Shield />
				</div>
				<h3>Type-Safe</h3>
				<p>Full TypeScript support with generics for complete type safety across your forms</p>
			</div>

			<div class="feature-card">
				<div class="feature-icon">
					<CheckCircle2 />
				</div>
				<h3>Smart Validation</h3>
				<p>Per-step validation with error handling and progress tracking built-in</p>
			</div>

			<div class="feature-card">
				<div class="feature-icon">
					<Palette />
				</div>
				<h3>Customizable</h3>
				<p>Flexible styling with CSS variables and full control over step components</p>
			</div>

			<div class="feature-card">
				<div class="feature-icon">
					<Smartphone />
				</div>
				<h3>Responsive</h3>
				<p>Mobile-first design that works beautifully on all screen sizes</p>
			</div>
		</div>
	</section>

	<section class="demo-preview">
		<h2>See It In Action</h2>
		<p class="section-subtitle">
			Experience a complete checkout flow with validation and persistence
		</p>

		<div class="preview-card">
			<div class="preview-steps">
				<div class="preview-step">
					<div class="step-number">1</div>
					<div class="step-info">
						<h4>Personal Info</h4>
						<p>Collect user details</p>
					</div>
				</div>
				<div class="step-arrow">→</div>
				<div class="preview-step">
					<div class="step-number">2</div>
					<div class="step-info">
						<h4>Shipping</h4>
						<p>Address details</p>
					</div>
				</div>
				<div class="step-arrow">→</div>
				<div class="preview-step">
					<div class="step-number">3</div>
					<div class="step-info">
						<h4>Payment</h4>
						<p>Secure checkout</p>
					</div>
				</div>
				<div class="step-arrow">→</div>
				<div class="preview-step">
					<div class="step-number">4</div>
					<div class="step-info">
						<h4>Review</h4>
						<p>Confirm order</p>
					</div>
				</div>
			</div>

			<button class="btn btn-large" onclick={startDemo}>
				<span>Start Interactive Demo</span>
				<span class="arrow">→</span>
			</button>
		</div>
	</section>

	<section class="code-example">
		<h2>Simple to Use</h2>
		<div class="code-block">
			<pre><code
					>&lt;script lang="ts"&gt;
  import Wizard from '$lib/wizard/Wizard.svelte'
  
  const steps = [
    &#123; id: 'step1', label: 'Personal Info' &#125;,
    &#123; id: 'step2', label: 'Shipping' &#125;,
    &#123; id: 'step3', label: 'Payment' &#125;
  ]
  
  async function handleComplete(data) &#123;
    await submitOrder(data)
  &#125;
&lt;/script&gt;

&lt;Wizard &#123;steps&#125; &#123;initialData&#125; onComplete=&#123;handleComplete&#125;&gt;
  &#123;#snippet children()&#125;
    &lt;!-- Your step components --&gt;
  &#123;/snippet&#125;
&lt;/Wizard&gt;</code
				></pre>
		</div>
	</section>

	<footer class="landing-footer">
		<p>
			Built with <Heart class="heart-icon" /> using Svelte 5, SvelteKit, and TypeScript
		</p>
		<p class="footer-links">
			<a href="/checkout">Demo</a>
			<span>•</span>
			<a href="/orders">Orders</a>
			<span>•</span>
			<a href="https://github.com/yourusername/sv-wizard">GitHub</a>
			<span>•</span>
			<a href="https://svelte.dev">Svelte</a>
		</p>
	</footer>
</main>

<style>
	:global(body) {
		background: #fafbfc;
	}

	.landing-page {
		min-height: 100vh;
		background:
			radial-gradient(1400px 900px at 20% -10%, rgba(99, 102, 241, 0.08) 0%, transparent 60%),
			radial-gradient(1000px 700px at 80% 10%, rgba(147, 51, 234, 0.06) 0%, transparent 55%),
			linear-gradient(180deg, #fafbfc 0%, #ffffff 40%, #fafbfc 100%);
	}

	/* Hero Section */
	.hero {
		padding: 6rem 2rem 4rem;
		text-align: center;
	}

	.hero-content {
		max-width: 800px;
		margin: 0 auto;
	}

	.hero-title {
		font-size: clamp(2.5rem, 6vw, 4.5rem);
		font-weight: 800;
		margin: 0 0 1.5rem;
		line-height: 1.1;
	}

	.gradient-text {
		background: orangered;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.hero-subtitle {
		font-size: clamp(1.1rem, 2vw, 1.35rem);
		color: #64748b;
		margin: 0 0 2.5rem;
		max-width: 600px;
		margin-left: auto;
		margin-right: auto;
		line-height: 1.6;
	}

	/* CTA Buttons */
	.cta-group {
		display: flex;
		gap: 1rem;
		justify-content: center;
		margin-bottom: 2rem;
		flex-wrap: wrap;
	}

	.btn {
		padding: 0.875rem 2rem;
		font-size: 1rem;
		font-weight: 600;
		border-radius: 12px;
		border: none;
		cursor: pointer;
		transition: all 0.3s;
		text-decoration: none;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.btn-primary {
		background: orangered;
		color: white;
		box-shadow:
			0 4px 12px rgba(255, 69, 0, 0.3),
			0 1px 3px rgba(0, 0, 0, 0.1);
	}

	.btn-primary:hover {
		transform: translateY(-2px);
		box-shadow:
			0 6px 20px rgba(255, 69, 0, 0.4),
			0 2px 5px rgba(0, 0, 0, 0.1);
	}

	.btn-secondary {
		background: white;
		color: orangered;
		border: 2px solid #e5e7eb;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
	}

	.btn-secondary:hover {
		border-color: orangered;
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(255, 69, 0, 0.15);
	}

	.btn-large {
		padding: 1.25rem 3rem;
		font-size: 1.125rem;
		background: linear-gradient(135deg, #ff4500 0%, #ff6347 100%);
		color: white;
		box-shadow:
			0 4px 16px rgba(255, 69, 0, 0.3),
			0 1px 3px rgba(0, 0, 0, 0.1);
	}

	.btn-large:hover {
		transform: translateY(-3px);
		box-shadow:
			0 8px 24px rgba(255, 69, 0, 0.4),
			0 2px 6px rgba(0, 0, 0, 0.1);
	}

	.arrow {
		font-size: 1.25rem;
		transition: transform 0.3s;
	}

	.btn-large:hover .arrow {
		transform: translateX(4px);
	}

	/* Tech Badges */
	.tech-badges {
		display: flex;
		gap: 0.75rem;
		justify-content: center;
		flex-wrap: wrap;
	}

	.badge {
		padding: 0.5rem 1rem;
		background: rgba(255, 69, 0, 0.1);
		color: orangered;
		border-radius: 999px;
		font-size: 0.875rem;
		font-weight: 600;
		border: 1px solid rgba(255, 69, 0, 0.2);
	}

	/* Features Section */
	.features,
	.demo-preview,
	.code-example {
		padding: 4rem 2rem;
		max-width: 1200px;
		margin: 0 auto;
	}

	.features h2,
	.demo-preview h2,
	.code-example h2 {
		text-align: center;
		font-size: clamp(2rem, 4vw, 2.75rem);
		font-weight: 700;
		margin: 0 0 3rem;
		color: #1e293b;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
	}

	.features h2 :global(.sparkles-icon) {
		width: clamp(1.75rem, 3.5vw, 2.25rem);
		height: clamp(1.75rem, 3.5vw, 2.25rem);
		color: #f59e0b;
		stroke-width: 2px;
	}

	.section-subtitle {
		text-align: center;
		font-size: 1.125rem;
		color: #64748b;
		margin: -1.5rem 0 3rem;
	}

	.features-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 2rem;
	}

	.feature-card {
		padding: 2rem;
		background: white;
		border-radius: 16px;
		border: 1px solid #e5e7eb;
		transition: all 0.3s;
	}

	.feature-card:hover {
		transform: translateY(-4px);
		box-shadow:
			0 12px 24px rgba(0, 0, 0, 0.08),
			0 4px 8px rgba(0, 0, 0, 0.04);
		border-color: #d1d5db;
	}

	.feature-icon {
		margin-bottom: 1rem;
		color: orangered;
	}

	.feature-icon :global(svg) {
		width: 40px;
		height: 40px;
		stroke-width: 1.5px;
	}

	.feature-card h3 {
		margin: 0 0 0.75rem;
		font-size: 1.25rem;
		font-weight: 600;
		color: #1e293b;
	}

	.feature-card p {
		margin: 0;
		color: #64748b;
		line-height: 1.6;
		font-size: 0.9375rem;
	}

	/* Demo Preview */
	.preview-card {
		background: white;
		border-radius: 20px;
		padding: 3rem;
		border: 1px solid #e5e7eb;
		box-shadow:
			0 8px 24px rgba(0, 0, 0, 0.06),
			0 2px 6px rgba(0, 0, 0, 0.04);
	}

	.preview-steps {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 1.5rem;
		margin-bottom: 2.5rem;
		flex-wrap: wrap;
	}

	.preview-step {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.step-number {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		background: linear-gradient(135deg, #ff4500 0%, #ff6347 100%);
		color: white;
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: 700;
		font-size: 1.125rem;
		box-shadow: 0 4px 12px rgba(255, 69, 0, 0.3);
	}

	.step-info h4 {
		margin: 0;
		font-size: 0.9375rem;
		font-weight: 600;
		color: #1e293b;
	}

	.step-info p {
		margin: 0.125rem 0 0;
		font-size: 0.8125rem;
		color: #64748b;
	}

	.step-arrow {
		font-size: 1.5rem;
		color: #cbd5e1;
		font-weight: 300;
	}

	/* Code Example */
	.code-block {
		background: #1e293b;
		border-radius: 16px;
		padding: 2rem;
		overflow-x: auto;
		box-shadow:
			0 8px 24px rgba(0, 0, 0, 0.15),
			0 2px 6px rgba(0, 0, 0, 0.1);
	}

	.code-block pre {
		margin: 0;
		font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
	}

	.code-block code {
		color: #e2e8f0;
		font-size: 0.875rem;
		line-height: 1.7;
	}

	/* Footer */
	.landing-footer {
		padding: 3rem 2rem;
		text-align: center;
		border-top: 1px solid #e5e7eb;
		background: white;
	}

	.landing-footer p {
		margin: 0.5rem 0;
		color: #64748b;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
	}

	.landing-footer :global(.heart-icon) {
		width: 18px;
		height: 18px;
		color: #ef4444;
		fill: #ef4444;
	}

	.footer-links {
		display: flex;
		gap: 1rem;
		justify-content: center;
		align-items: center;
	}

	.footer-links a {
		color: #6366f1;
		text-decoration: none;
		font-weight: 500;
		transition: color 0.2s;
	}

	.footer-links a:hover {
		color: #4f46e5;
		text-decoration: underline;
	}

	/* Responsive */
	@media (max-width: 768px) {
		.hero {
			padding: 4rem 1.5rem 3rem;
		}

		.features,
		.demo-preview,
		.code-example {
			padding: 3rem 1.5rem;
		}

		.preview-card {
			padding: 2rem 1.5rem;
		}

		.preview-steps {
			flex-direction: column;
			gap: 1rem;
		}

		.step-arrow {
			transform: rotate(90deg);
		}

		.cta-group {
			flex-direction: column;
			align-items: center;
		}

		.btn {
			width: 100%;
			max-width: 300px;
			justify-content: center;
		}

		.code-block {
			padding: 1.5rem;
		}

		.code-block code {
			font-size: 0.8125rem;
		}
	}
</style>
