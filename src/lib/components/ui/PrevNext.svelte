<script lang="ts">
	import type { IconComponent } from '$lib/data';

	type PrevNextItem = {
		title: string;
		href: string;
		index: number;
		icon?: IconComponent;
		meta?: string;
	};

	let {
		prev,
		next,
		prevLabel = 'Previous',
		nextLabel = 'Next',
		ariaLabel = 'More navigation'
	}: {
		prev?: PrevNextItem;
		next?: PrevNextItem;
		prevLabel?: string;
		nextLabel?: string;
		ariaLabel?: string;
	} = $props();
</script>

<nav aria-label={ariaLabel} class="prevnext">
	{#if prev}
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- hrefs are resolved by the caller -->
		<a href={prev.href}>
			<small>{prevLabel}</small>
			<span class="wrapany">{prev.title}</span>
			{#if prev.meta}
				<small>{prev.meta}</small>
			{/if}
		</a>
	{/if}
	{#if next}
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- hrefs are resolved by the caller -->
		<a href={next.href}>
			<small>{nextLabel}</small>
			<span class="wrapany">{next.title}</span>
			{#if next.meta}
				<small>{next.meta}</small>
			{/if}
		</a>
	{/if}
</nav>
