<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowRight, ArrowUpRight } from 'lucide-svelte';
	import type { ResolvedPortfolioProject } from '$lib/data';
	import { toneFor } from '$lib/utils/tone';
	import Button from '$lib/components/ui/Button.svelte';
	import Cover from '$lib/components/ui/Cover.svelte';
	import StatStrip from '$lib/components/ui/StatStrip.svelte';

	let { projects }: { projects: ResolvedPortfolioProject[] } = $props();
	const uid = $props.id();

	let visible = $derived(projects.slice(0, 4));
	let selectedIndex = $state(0);
	let activeIndex = $derived(
		visible.length === 0 ? 0 : selectedIndex < visible.length ? selectedIndex : 0
	);

	$effect(() => {
		if (selectedIndex >= visible.length && selectedIndex !== 0) selectedIndex = 0;
	});

	function select(index: number) {
		selectedIndex = index;
	}

	function focusTab(index: number) {
		document.getElementById(`tab-${uid}-${index}`)?.focus();
	}

	function handleTabKey(event: KeyboardEvent, index: number) {
		const last = visible.length - 1;
		let next: number | null = null;
		if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
			next = index === last ? 0 : index + 1;
		if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = index === 0 ? last : index - 1;
		if (event.key === 'Home') next = 0;
		if (event.key === 'End') next = last;
		if (next === null) return;
		event.preventDefault();
		select(next);
		focusTab(next);
	}
</script>

<section id="projects" class="sec" aria-labelledby={`${uid}-projects-title`}>
	<div class="sec-head">
		<div>
			<p class="kicker mono"><em>02</em> Projects</p>
			<h2 id={`${uid}-projects-title`}>Open a drawer.</h2>
		</div>
		<a class="link" href={resolve('/portfolio')}>
			Browse portfolio ({projects.length})
			<ArrowRight class="size-4" aria-hidden="true" />
		</a>
	</div>

	{#if visible.length === 0}
		<div class="empty">
			<h3>Projects are on the way.</h3>
			<p class="muted">The drawers are empty for now.</p>
		</div>
	{:else}
		<div class={['drawer', toneFor(visible[activeIndex]?.category ?? '')].join(' ')}>
			<div class="tabs" role="tablist" aria-label="Projects">
				{#each visible as project, i (`${project.id}\0${i}`)}
					<button
						type="button"
						role="tab"
						id={`tab-${uid}-${i}`}
						aria-controls={`panel-${uid}-${i}`}
						aria-selected={activeIndex === i}
						tabindex={activeIndex === i ? 0 : -1}
						class={['tab', toneFor(project.category)].join(' ')}
						onclick={() => select(i)}
						onkeydown={(event) => handleTabKey(event, i)}
					>
						<b>No. {String(i + 1).padStart(2, '0')}</b>
						<span>{project.title}</span>
					</button>
				{/each}
			</div>

			<div class="min-w-0">
				{#each visible as project, i (`${project.id}\0${i}`)}
					<div
						class={['panel', toneFor(project.category)].join(' ')}
						role="tabpanel"
						id={`panel-${uid}-${i}`}
						aria-labelledby={`tab-${uid}-${i}`}
						hidden={activeIndex !== i}
					>
						<Cover title={project.title} category={project.category} image={project.coverImage} />
						<div class="panel-body">
							<span class="cat">{project.category}</span>
							<h3 class="wrapany mt-2.5">{project.title}</h3>
							<p class="wrapany">{project.description}</p>

							{#if project.stats.length > 0}
								<div class="mt-4">
									<StatStrip stats={project.stats.slice(0, 3)} />
								</div>
							{/if}

							{#if project.techStack.length > 0}
								<ul class="tags mt-4">
									{#each project.techStack as tech, ti (`${tech}\0${ti}`)}
										<li class="tag">{tech}</li>
									{/each}
								</ul>
							{/if}

							<div class="panel-actions">
								<Button variant="primary" href={resolve('/portfolio/[id]', { id: project.id })}>
									Read the case
								</Button>
								{#if project.link && project.link !== '#'}
									<a
										class="link"
										href={project.link}
										target="_blank"
										rel="external noopener noreferrer"
									>
										Visit live site
										<ArrowUpRight class="size-4" aria-hidden="true" />
										<span class="sr-only"> (opens in a new tab)</span>
									</a>
								{:else}
									<span class="muted">No public link yet</span>
								{/if}
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	{/if}
</section>
