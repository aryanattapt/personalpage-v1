<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		variant = 'primary',
		href,
		size = 'md',
		type = 'button',
		disabled = false,
		onclick,
		download,
		target,
		rel,
		ariaLabel,
		class: className = '',
		children
	}: {
		variant?: 'primary' | 'secondary' | 'ghost' | 'flat';
		href?: string;
		size?: 'md' | 'sm' | 'lg';
		type?: 'button' | 'submit' | 'reset';
		disabled?: boolean;
		onclick?: (event: MouseEvent) => void;
		download?: boolean | string;
		target?: '_blank' | '_self';
		rel?: string;
		ariaLabel?: string;
		class?: string;
		children: Snippet;
	} = $props();

	const variantClasses = {
		primary: 'primary',
		secondary: '',
		ghost: 'ghost',
		flat: 'flat'
	};

	let classes = $derived(
		['btn', variantClasses[variant], size === 'sm' ? 'min-h-11 px-4 text-sm' : '', className].join(
			' '
		)
	);
</script>

{#if href}
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- callers pass resolved internal paths or safeUrl/mailto/tel/download URLs -->
	<a {href} {download} {target} {rel} aria-label={ariaLabel} class={classes}>
		{@render children()}
	</a>
{:else}
	<button {type} {disabled} {onclick} aria-label={ariaLabel} class={classes}>
		{@render children()}
	</button>
{/if}
