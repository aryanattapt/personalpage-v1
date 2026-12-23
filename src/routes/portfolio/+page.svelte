<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { SvelteURLSearchParams } from 'svelte/reactivity';
	import { afterNavigate, replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import { siteContent, siteLoadStatus } from '$lib/stores/site';
	import FilterBar from '$lib/components/ui/FilterBar.svelte';
	import EmptyState from '$lib/components/ui/EmptyState.svelte';
	import ArchiveRow from '$lib/components/portfolio/ArchiveRow.svelte';

	const description =
		'A curated showcase of my engineering work across web development, architecture, and intelligent workflow automation.';
	const sortOptions = [
		{ value: 'newest', label: 'Recent first' },
		{ value: 'oldest', label: 'Oldest first' },
		{ value: 'titleAsc', label: 'Title A–Z' }
	];

	let site = $derived($siteContent);
	let dataSettled = $derived($siteLoadStatus === 'ready' || $siteLoadStatus === 'error');
	let searchQuery = $state('');
	let selectedCategory = $state('All');
	let sortBy = $state('newest');
	let hydrated = $state(false);
	let pendingCategory = $state<string | null>(null);

	let categories = $derived(['All', ...new Set(site.portfolioProjects.map((p) => p.category))]);

	let filteredProjects = $derived.by(() => {
		let items = [...site.portfolioProjects];
		if (searchQuery.trim()) {
			const q = searchQuery.toLowerCase();
			items = items.filter(
				(project) =>
					project.title.toLowerCase().includes(q) ||
					project.description.toLowerCase().includes(q) ||
					project.tags.some((tag) => tag.toLowerCase().includes(q)) ||
					project.techStack.some((tech) => tech.toLowerCase().includes(q))
			);
		}
		if (selectedCategory !== 'All') {
			items = items.filter((project) => project.category === selectedCategory);
		}
		items.sort((a, b) => {
			if (sortBy === 'newest') return b.date.localeCompare(a.date);
			if (sortBy === 'oldest') return a.date.localeCompare(b.date);
			if (sortBy === 'titleAsc') return a.title.localeCompare(b.title);
			return 0;
		});
		return items;
	});

	let emptyText = $derived(
		searchQuery.trim()
			? `Nothing for "${searchQuery.trim()}" in ${selectedCategory}.`
			: selectedCategory !== 'All'
				? `No projects in ${selectedCategory}.`
				: 'No projects to show yet.'
	);

	function syncFromUrl(url: URL) {
		searchQuery = url.searchParams.get('q') ?? '';
		const sort = url.searchParams.get('sort');
		sortBy = sort && sortOptions.some((option) => option.value === sort) ? sort : 'newest';
		const category = url.searchParams.get('category');
		if (category) {
			pendingCategory = category;
			selectedCategory = category;
		} else {
			pendingCategory = null;
			selectedCategory = 'All';
		}
	}

	onMount(() => {
		syncFromUrl(new URL(window.location.href));
		hydrated = true;
	});

	afterNavigate(() => {
		syncFromUrl(new URL(window.location.href));
	});

	$effect(() => {
		if (!dataSettled || pendingCategory === null) return;
		if (selectedCategory === pendingCategory && !categories.includes(pendingCategory)) {
			selectedCategory = 'All';
		}
		pendingCategory = null;
	});

	$effect(() => {
		if (!hydrated || !dataSettled || pendingCategory !== null) return;
		const params = new SvelteURLSearchParams();
		if (searchQuery.trim()) params.set('q', searchQuery.trim());
		if (selectedCategory !== 'All') params.set('category', selectedCategory);
		if (sortBy !== 'newest') params.set('sort', sortBy);
		const query = params.toString();
		const target = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
		const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
		if (target === current) return;
		const nextState = untrack(() => page.state);
		// eslint-disable-next-line svelte/no-navigation-without-resolve -- same-page query string update
		replaceState(target, nextState);
	});

	function clearFilters() {
		searchQuery = '';
		selectedCategory = 'All';
		sortBy = 'newest';
	}
</script>

<svelte:head>
	<title>Portfolio · Arya</title>
	<meta name="description" content={description} />
	<meta property="og:title" content="Portfolio · Arya" />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
</svelte:head>

<header class="page-head">
	<p class="kicker mono"><em>03</em> Archive</p>
	<h1>Portfolio</h1>
	<p>{description}</p>
</header>

<FilterBar
	idPrefix="portfolio"
	bind:q={searchQuery}
	bind:sort={sortBy}
	bind:selected={selectedCategory}
	options={categories}
	groupLabel="Filter by category"
	{sortOptions}
	placeholder="Search by name, tag, or tech"
/>

<p class="count mono" aria-live="polite">
	Showing {filteredProjects.length} of {site.portfolioProjects.length} projects
</p>

{#if filteredProjects.length > 0}
	<ul class="shelf-list">
		{#each filteredProjects as project, i (`${project.id}\0${i}`)}
			<ArchiveRow {project} />
		{/each}
	</ul>
{:else if pendingCategory !== null && !dataSettled}
	<div class="skel" aria-busy="true" aria-hidden="true">
		<i></i>
		<i></i>
		<i></i>
	</div>
	<span class="sr-only" role="status">Loading projects…</span>
{:else}
	<EmptyState
		title="No projects match"
		text={emptyText}
		actionLabel="Clear filters"
		onaction={clearFilters}
	/>
{/if}
