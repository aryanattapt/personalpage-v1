<script lang="ts">
	import { resolve } from '$app/paths';
	import type { ResolvedBlogPost } from '$lib/data';
	import { formatDate } from '$lib/utils/format';
	import Cover from '$lib/components/ui/Cover.svelte';
	import Chip from '$lib/components/ui/Chip.svelte';

	let {
		post,
		variant = 'compact'
	}: {
		post: ResolvedBlogPost;
		variant?: 'compact' | 'feature';
	} = $props();

	let visibleTags = $derived(post.tags.slice(0, variant === 'feature' ? 3 : 2));
	let extraTags = $derived(Math.max(0, post.tags.length - visibleTags.length));
</script>

<article
	class={[
		'group ease-snap hover:shadow-pop relative rounded-card border-[1.5px] border-ink bg-card p-3 transition duration-[250ms] focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-ink hover:-translate-x-0.5 hover:-translate-y-0.5',
		variant === 'feature' ? 'grid gap-4 lg:grid-cols-12 lg:items-center' : ''
	].join(' ')}
>
	<div class={variant === 'feature' ? 'lg:col-span-5' : ''}>
		<Cover title={post.title} category={post.tags[0] ?? ''} image={post.coverImage} />
	</div>

	<div class={variant === 'feature' ? 'p-2 md:p-4 lg:col-span-7' : 'p-3 pt-4'}>
		<p class="meta flex flex-wrap items-center gap-x-2 gap-y-1">
			<span>{formatDate(post.date)}</span>
			<span aria-hidden="true">·</span>
			<span>{post.readingTime} read</span>
		</p>

		<h3 class="mt-2 font-display text-2xl leading-tight font-semibold text-ink">
			<a href={resolve('/blog/[id]', { id: String(post.id) })} class="stretched-link line-clamp-2"
				>{post.title}</a
			>
		</h3>

		<p class="text-ink-2 mt-2 line-clamp-3 text-base leading-relaxed">{post.excerpt}</p>

		<div class="mt-4 flex flex-wrap gap-2">
			{#each visibleTags as tag, ti (`${tag}\0${ti}`)}
				<Chip label={tag} />
			{/each}
			{#if extraTags > 0}
				<Chip label={`+${extraTags}`} />
			{/if}
		</div>
	</div>
</article>
