<script lang="ts">
	import { Check } from 'lucide-svelte';

	let {
		label,
		as = 'span',
		pressed = false,
		onclick,
		class: className = ''
	}: {
		label: string;
		as?: 'span' | 'button';
		pressed?: boolean;
		onclick?: () => void;
		class?: string;
	} = $props();
</script>

{#if as === 'button'}
	<button type="button" aria-pressed={pressed} {onclick} class={['chip', className].join(' ')}>
		{#if pressed}
			<Check class="size-4 shrink-0" aria-hidden="true" />
		{/if}
		{label}
	</button>
{:else}
	<span class={['tag', className].join(' ')}>{label}</span>
{/if}
