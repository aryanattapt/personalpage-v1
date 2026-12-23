<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowLeft, ArrowUpRight, Home, RefreshCw } from 'lucide-svelte';
	import { NEKOTAKUMI_URL } from '$lib/utils/nav';
	import Button from './Button.svelte';

	let {
		status,
		kind = 'page',
		message = '',
		noindex = false
	}: {
		status: number;
		kind?: 'page' | 'project' | 'blog';
		message?: string;
		noindex?: boolean;
	} = $props();

	let isNotFound = $derived(status === 404);

	let title = $derived.by(() => {
		if (!isNotFound) return 'Something broke on our side.';
		if (kind === 'blog') return 'The blog is taking a break.';
		if (kind === 'project') return 'That drawer is empty.';
		return 'This page wandered off.';
	});

	let description = $derived.by(() => {
		if (!isNotFound) return "It's not you. Give it a moment and try again.";
		if (kind === 'blog') return 'Experiments and notes live at Nekotakumi.';
		if (kind === 'project') return 'The project may have moved or been renamed.';
		return 'The link may be old, or the page was moved. Try one of these instead.';
	});

	let documentTitle = $derived(
		`${status} · ${isNotFound ? 'Page not found' : 'Something went wrong'} · Arya`
	);

	function retry() {
		window.location.reload();
	}
</script>

<svelte:head>
	<title>{documentTitle}</title>
	{#if noindex}
		<meta name="robots" content="noindex" />
	{/if}
</svelte:head>

<section class="lost max-w-site mx-auto mt-6">
	<span class="code" aria-hidden="true">{status}</span>
	<h1 class="lost-title">{title}</h1>
	<p class="lost-copy">{description}</p>

	<div class="actions">
		{#if isNotFound}
			{#if kind === 'project'}
				<Button href={resolve('/portfolio')}>
					<ArrowLeft class="size-4" aria-hidden="true" />
					See portfolio
				</Button>
				<Button variant="secondary" href={resolve('/')}>
					<Home class="size-4" aria-hidden="true" />
					Back home
				</Button>
			{:else if kind === 'blog'}
				<Button href={resolve('/')}>
					<Home class="size-4" aria-hidden="true" />
					Back home
				</Button>
				<Button variant="secondary" href={NEKOTAKUMI_URL} target="_blank" rel="noopener noreferrer">
					Visit Nekotakumi
					<ArrowUpRight class="size-4" aria-hidden="true" />
					<span class="sr-only"> (opens in a new tab)</span>
				</Button>
			{:else}
				<Button href={resolve('/')}>
					<Home class="size-4" aria-hidden="true" />
					Back to home
				</Button>
				<Button variant="secondary" href={resolve('/portfolio')}>See portfolio</Button>
				<Button variant="secondary" href={NEKOTAKUMI_URL} target="_blank" rel="noopener noreferrer">
					Visit Nekotakumi
					<ArrowUpRight class="size-4" aria-hidden="true" />
					<span class="sr-only"> (opens in a new tab)</span>
				</Button>
			{/if}
		{:else}
			<Button onclick={retry}>
				<RefreshCw class="size-4" aria-hidden="true" />
				Try again
			</Button>
			<Button variant="secondary" href={resolve('/')}>
				<Home class="size-4" aria-hidden="true" />
				Back to home
			</Button>
		{/if}
	</div>

	<details class="mx-auto mt-8 max-w-[52ch] text-left">
		<summary class="meta cursor-pointer">Technical details</summary>
		<p class="meta wrapany mt-2">Status {status}</p>
		{#if message}
			<p class="meta wrapany mt-1">{message}</p>
		{/if}
	</details>
</section>
