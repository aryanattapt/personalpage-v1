<script lang="ts">
	import type { ContentBlock } from '$lib/data';
	import { collectHeadings } from '$lib/content/headings';
	import RichText from './RichText.svelte';
	import CodeBlock from './CodeBlock.svelte';

	let { blocks }: { blocks: ContentBlock[] } = $props();

	let headingEntries = $derived(collectHeadings(blocks));
</script>

<div class="max-w-[68ch]">
	{#each blocks as block, i (`${block.type}-${i}`)}
		{#if block.type === 'text'}
			<p class="my-5 text-lg leading-[1.75] whitespace-pre-line text-ink">
				<RichText value={block.value} />
			</p>
		{:else if block.type === 'heading'}
			{@const headingId = headingEntries.find((entry) => entry.blockIndex === i)?.id ?? ''}
			<h2
				id={headingId}
				class="group mt-14 mb-4 scroll-mt-24 font-display text-[clamp(1.75rem,1.4rem+1.4vw,2.25rem)] leading-tight font-bold text-ink"
			>
				{block.value}
				<a
					href={`#${headingId}`}
					aria-label="Link to section"
					class="text-ink-3 ml-2 inline-flex min-h-6 min-w-6 items-center justify-center px-1 font-mono text-base opacity-0 transition-opacity duration-[150ms] group-hover:opacity-100 focus-visible:opacity-100"
					>#</a
				>
			</h2>
		{:else if block.type === 'image'}
			{#if block.value}
				<figure class="my-10">
					<div class="aspect-video overflow-hidden rounded-card border border-line bg-paper-2">
						<img
							src={block.value}
							alt={block.caption ?? ''}
							class="h-full w-full object-cover"
							loading="lazy"
							decoding="async"
							referrerpolicy="no-referrer"
						/>
					</div>
					{#if block.caption}
						<figcaption class="meta mt-3">{block.caption}</figcaption>
					{/if}
				</figure>
			{/if}
		{:else if block.type === 'code'}
			<CodeBlock value={block.value} />
		{/if}
	{/each}
</div>
