<script lang="ts">
	import { ExternalLink } from 'lucide-svelte';
	import type { ResolvedPortfolioProject } from '$lib/data';
	import { formatMonth } from '$lib/utils/format';

	let { project }: { project: ResolvedPortfolioProject } = $props();
</script>

<aside class="label-card" aria-label="Project facts">
	{#if project.techStack.length > 0}
		<section>
			<h2>Built with</h2>
			<ul class="tags">
				{#each project.techStack as tech, ti (`${tech}\0${ti}`)}
					<li class="tag wrapany">{tech}</li>
				{/each}
			</ul>
		</section>
	{/if}

	{#if project.tags.length > 0}
		<section>
			<h2>Tags</h2>
			<ul class="tags">
				{#each project.tags as tag, ti (`${tag}\0${ti}`)}
					<li class="tag wrapany">{tag}</li>
				{/each}
			</ul>
		</section>
	{/if}

	<section>
		<h2>Details</h2>
		<dl class="mt-2 space-y-1 text-sm">
			<div class="flex flex-wrap gap-x-2">
				<dt class="muted">Category</dt>
				<dd class="wrapany">{project.category}</dd>
			</div>
			<div class="flex flex-wrap gap-x-2">
				<dt class="muted">Date</dt>
				<dd class="wrapany">{formatMonth(project.date)}</dd>
			</div>
			<div class="flex flex-wrap gap-x-2">
				<dt class="muted">Link</dt>
				<dd class="min-w-0">
					{#if project.link && project.link !== '#'}
						<a class="link" href={project.link} target="_blank" rel="external noopener noreferrer">
							<span class="wrapany">{project.link.replace(/^https?:\/\//, '')}</span>
							<ExternalLink class="size-3.5 shrink-0" aria-hidden="true" />
							<span class="sr-only"> (opens in a new tab)</span>
						</a>
					{:else}
						<span class="muted">No public link yet</span>
					{/if}
				</dd>
			</div>
		</dl>
	</section>
</aside>
