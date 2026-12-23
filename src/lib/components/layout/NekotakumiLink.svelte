<script lang="ts">
	import { ArrowUpRight } from 'lucide-svelte';
	import { NEKOTAKUMI_URL } from '$lib/utils/nav';

	let {
		variant = 'card',
		class: className = ''
	}: {
		variant?: 'card' | 'chip' | 'inline';
		class?: string;
	} = $props();

	const variantClasses = {
		card: 'neko-card',
		chip: 'neko-chip',
		inline: 'neko-inline'
	};
	const linkAttrs = {
		href: NEKOTAKUMI_URL,
		target: '_blank',
		rel: 'noopener noreferrer'
	};
</script>

<a {...linkAttrs} class={[variantClasses[variant], className].join(' ')}>
	{#if variant === 'card'}
		<strong>
			Nekotakumi
			<ArrowUpRight class="size-[1.15rem]" aria-hidden="true" />
		</strong>
		<span>My R&amp;D lab: experiments and notes.</span>
	{:else}
		Nekotakumi
		<ArrowUpRight class="size-[1.15rem]" aria-hidden="true" />
	{/if}
	<span class="sr-only"> (opens in a new tab)</span>
</a>
