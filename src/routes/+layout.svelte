<script lang="ts">
	import { browser } from '$app/environment';
	import Header from './Header.svelte';
	import { getInitialLocale, i18n, setLocale } from '$lib/i18n.svelte';
	import './layout.css';

	let { children } = $props();

	// Apply the visitor's saved language choice after hydration so the
	// server-rendered default ('th') always matches on first paint.
	$effect(() => {
		if (!browser) return;
		const stored = getInitialLocale();
		if (stored !== 'th') {
			setLocale(stored);
		} else {
			document.documentElement.lang = i18n.locale;
		}
	});
</script>

<div class="app">
	<Header />
	<main>{@render children()}</main>

	<footer>
		<p>© {new Date().getFullYear()} มัลลิกา อินทร์ทรัพย์ · Mind</p>
	</footer>
</div>

<style>
	.app {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	main {
		flex: 1;
		display: flex;
		flex-direction: column;
		padding: 1rem;
		width: 100%;
		max-width: 56rem;
		margin: 0 auto;
		box-sizing: border-box;
	}

	footer {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		padding: 1.5rem;
		opacity: 0.7;
		font-size: 0.85rem;
	}
</style>
