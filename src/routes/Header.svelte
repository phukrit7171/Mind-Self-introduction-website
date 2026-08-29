<script lang="ts">
	import { resolve } from '$app/paths';
	import { i18n, toggleLocale } from '$lib/i18n.svelte';
</script>

<header>
	<a class="brand" href={resolve('/')}>
		<span class="brand-name">มัลลิกา</span>
		<span class="brand-sub">Mind's Craft</span>
	</a>

	<button
		type="button"
		class="lang-toggle"
		onclick={toggleLocale}
		aria-label={i18n.locale === 'th' ? 'Switch to English' : 'เปลี่ยนภาษาเป็นไทย'}
	>
		{i18n.locale === 'th' ? 'EN' : 'ไทย'}
	</button>
</header>

<style>
	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1rem 1.5rem;
	}

	.brand {
		display: flex;
		flex-direction: column;
		line-height: 1.2;
		text-decoration: none;
	}

	.brand-name {
		font-size: 1.1rem;
		font-weight: 700;
		color: var(--color-theme-1);
	}

	.brand-sub {
		font-size: 0.75rem;
		letter-spacing: 0.15em;
		text-transform: uppercase;
		color: var(--color-text);
		opacity: 0.7;
	}

	.lang-toggle {
		cursor: pointer;
		border: 1px solid var(--color-theme-1);
		background: transparent;
		color: var(--color-theme-1);
		border-radius: 999px;
		padding: 0.4rem 0.9rem;
		font-size: 0.85rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		transition:
			background 0.2s ease,
			color 0.2s ease;
	}

	.lang-toggle:hover {
		background: var(--color-theme-1);
		color: #fff;
	}
</style>
