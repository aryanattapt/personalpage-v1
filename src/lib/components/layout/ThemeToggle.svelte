<script lang="ts">
	import { Moon, Sun } from 'lucide-svelte';
	import { theme, toggleTheme } from '$lib/stores/theme.svelte';

	let {
		variant = 'full',
		class: className = ''
	}: {
		variant?: 'full' | 'icon';
		class?: string;
	} = $props();
</script>

<button
	type="button"
	class={[variant === 'full' ? 'theme-toggle' : 'icon-btn', className].join(' ')}
	aria-pressed={theme.dark}
	aria-label={variant === 'icon' ? 'Night Lab theme' : undefined}
	onclick={toggleTheme}
>
	<Moon class="theme-moon size-[1.15rem]" aria-hidden="true" />
	<Sun class="theme-sun size-[1.15rem]" aria-hidden="true" />
	{#if variant === 'full'}
		Night Lab
		<span class="theme-knob" aria-hidden="true"></span>
	{/if}
</button>
