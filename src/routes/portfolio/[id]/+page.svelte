<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { ExternalLink } from 'lucide-svelte';
	import { siteContent, siteLoadStatus } from '$lib/stores/site';
	import { toneFor } from '$lib/utils/tone';
	import { formatMonth } from '$lib/utils/format';
	import ErrorView from '$lib/components/ui/ErrorView.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Cover from '$lib/components/ui/Cover.svelte';
	import StatStrip from '$lib/components/ui/StatStrip.svelte';
	import PrevNext from '$lib/components/ui/PrevNext.svelte';
	import LabelCard from '$lib/components/portfolio/LabelCard.svelte';

	let site = $derived($siteContent);
	let projectId = $derived(page.params.id ?? '');
	let projectIndex = $derived(site.portfolioProjects.findIndex((item) => item.id === projectId));
	let project = $derived(projectIndex >= 0 ? site.portfolioProjects[projectIndex] : null);
	let settled = $derived($siteLoadStatus === 'ready' || $siteLoadStatus === 'error');
	let tone = $derived(toneFor(project?.category ?? ''));

	let showAbout = $derived(
		Boolean(
			project?.fullDescription?.trim() &&
			project.fullDescription.trim() !== project.description.trim()
		)
	);

	let prevItem = $derived.by(() => {
		if (!project || projectIndex <= 0) return undefined;
		const prev = site.portfolioProjects[projectIndex - 1];
		return {
			title: prev.title,
			href: resolve('/portfolio/[id]', { id: prev.id }),
			index: projectIndex - 1
		};
	});

	let nextItem = $derived.by(() => {
		if (!project || projectIndex >= site.portfolioProjects.length - 1) return undefined;
		const next = site.portfolioProjects[projectIndex + 1];
		return {
			title: next.title,
			href: resolve('/portfolio/[id]', { id: next.id }),
			index: projectIndex + 1
		};
	});
</script>

<svelte:head>
	{#if project}
		<title>{project.title} · Portfolio · Arya</title>
		<meta name="description" content={project.description.slice(0, 155)} />
		<meta property="og:title" content={`${project.title} · Portfolio · Arya`} />
		<meta property="og:description" content={project.description.slice(0, 155)} />
		<meta property="og:type" content="article" />
	{:else if !settled}
		<title>Portfolio · Arya</title>
	{/if}
</svelte:head>

{#if project}
	<div class="min-w-0">
		<nav aria-label="Breadcrumb" class="crumbs">
			<a href={resolve('/portfolio')}>Portfolio</a>
			<span aria-hidden="true">/</span>
			<span aria-current="page" class="wrapany min-w-0">{project.title}</span>
		</nav>

		<div class={['folder', tone].join(' ')}>
			<span class="folder-tab">{project.category} · {formatMonth(project.date)}</span>
			<header class="folder-body">
				<h1 class="wrapany">{project.title}</h1>
				<p class="wrapany">{project.description}</p>
				<div class="actions">
					{#if project.link && project.link !== '#'}
						<Button
							variant="primary"
							href={project.link}
							target="_blank"
							rel="external noopener noreferrer"
						>
							Visit live site
							<ExternalLink class="size-4" aria-hidden="true" />
							<span class="sr-only"> (opens in a new tab)</span>
						</Button>
					{:else}
						<span class="muted">No public link yet</span>
					{/if}
				</div>
			</header>
		</div>

		<div class={['detail-grid', tone].join(' ')}>
			<div class="min-w-0">
				<Cover title={project.title} category={project.category} image={project.coverImage} />

				{#if project.stats.length > 0}
					<StatStrip stats={project.stats} />
				{/if}

				{#if showAbout}
					<h2>About</h2>
					<p class="wrapany max-w-[60ch] text-[16px] leading-[1.7] text-ink">
						{project.fullDescription}
					</p>
				{/if}

				{#if project.features.length > 0}
					<h2>What it does</h2>
					<ol class="features">
						{#each project.features as feature, i (i)}
							<li>
								<b>{String(i + 1).padStart(2, '0')}</b>
								<div class="min-w-0">
									<h3 class="wrapany">{feature.title}</h3>
									<p class="wrapany mt-1">{feature.desc}</p>
								</div>
							</li>
						{/each}
					</ol>
				{/if}
			</div>

			<LabelCard {project} />
		</div>

		{#if prevItem || nextItem}
			<PrevNext
				prev={prevItem}
				next={nextItem}
				prevLabel="Previous project"
				nextLabel="Next project"
				ariaLabel="More projects"
			/>
		{/if}
	</div>
{:else if !settled}
	<div class="min-h-[50vh] py-10" aria-busy="true">
		<div class="skel" aria-hidden="true">
			<i></i>
			<i></i>
			<i></i>
		</div>
		<p class="meta mt-3" role="status">Loading project…</p>
	</div>
{:else}
	<ErrorView status={404} kind="project" noindex={true} />
{/if}
