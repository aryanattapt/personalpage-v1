<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowRight } from 'lucide-svelte';
	import type { ResolvedPortfolioProject } from '$lib/data';
	import { toneFor } from '$lib/utils/tone';
	import Cover from '$lib/components/ui/Cover.svelte';

	let { project }: { project: ResolvedPortfolioProject } = $props();

	let tone = $derived(toneFor(project.category));
	let year = $derived(/^\d{4}/.test(project.date) ? project.date.slice(0, 4) : project.date);
</script>

<li>
	<a class={['archive-row', tone].join(' ')} href={resolve('/portfolio/[id]', { id: project.id })}>
		<Cover title={project.title} category={project.category} image={project.coverImage} />
		<span class="row-body">
			<span class="cat">{project.category} · {year}</span>
			<h2 class="wrapany mt-2">{project.title}</h2>
			<p class="wrapany">{project.description}</p>
			<span class="tags">
				{#each project.tags.slice(0, 5) as tag, ti (`${tag}\0${ti}`)}
					<span class="tag wrapany">{tag}</span>
				{/each}
				{#if project.tags.length > 5}
					<span class="tag">+{project.tags.length - 5}</span>
				{/if}
			</span>
		</span>
		<span class="row-year" aria-hidden="true">
			{year}
			<ArrowRight class="size-5" />
		</span>
	</a>
</li>
