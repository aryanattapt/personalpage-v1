<script lang="ts">
	import { tick } from 'svelte';
	import { get } from 'svelte/store';
	import { AlertTriangle, X } from 'lucide-svelte';
	import { siteLoadError, siteLoadStatus, type SiteLoadStatus } from '$lib/stores/site';

	let {
		status,
		onretry
	}: {
		status: SiteLoadStatus;
		onretry: () => Promise<void> | void;
	} = $props();

	const isDev = import.meta.env.DEV;

	let dismissed = $state(false);
	let retrying = $state(false);
	let showToast = $state(false);
	let retryButton = $state<HTMLButtonElement | null>(null);

	$effect(() => {
		if (status !== 'error') dismissed = false;
	});

	$effect(() => {
		if (status !== 'loading') {
			showToast = false;
			return;
		}
		const timer = setTimeout(() => {
			showToast = true;
		}, 600);
		return () => clearTimeout(timer);
	});

	async function focusMain() {
		await tick();
		document.getElementById('main')?.focus();
	}

	async function handleRetry() {
		if (retrying) return;
		retrying = true;
		try {
			await onretry();
			const active = document.activeElement;
			if (get(siteLoadStatus) === 'ready' && (active === retryButton || active === document.body)) {
				await focusMain();
			}
		} finally {
			retrying = false;
		}
	}

	async function handleDismiss() {
		dismissed = true;
		await focusMain();
	}
</script>

{#if status === 'loading'}
	<div
		class="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 overflow-hidden bg-line"
		aria-hidden="true"
	>
		<div class="sync-bar h-full bg-accent"></div>
	</div>
	{#if showToast}
		<div
			role="status"
			aria-live="polite"
			class="sync-toast fixed left-4 z-40 inline-flex items-center gap-2 rounded-full border-[1.5px] border-edge bg-card px-4 py-2 text-sm font-semibold text-ink shadow-card"
		>
			Syncing latest content…
		</div>
	{/if}
{/if}

{#if (status === 'error' || retrying) && !dismissed}
	<div class="mx-auto w-full max-w-[1000px] px-4 pt-4 md:px-8 lg:px-10">
		<div
			class="flex flex-wrap items-center gap-3 rounded-card border-[1.5px] border-coral-ink bg-coral-soft px-4 py-3.5 text-ink"
			role="status"
		>
			<AlertTriangle class="size-5 shrink-0 text-coral-ink" aria-hidden="true" />
			<div class="min-w-[min(100%,14rem)] flex-1">
				<p class="wrapany font-semibold">
					Couldn't refresh content. You're seeing the saved version.
				</p>
				{#if isDev && $siteLoadError}
					<details class="meta mt-1">
						<summary class="cursor-pointer">Details</summary>
						<p class="wrapany mt-1">{$siteLoadError}</p>
					</details>
				{/if}
			</div>
			<div class="flex flex-wrap items-center gap-2">
				<button
					bind:this={retryButton}
					type="button"
					onclick={handleRetry}
					aria-disabled={retrying}
					aria-busy={retrying}
					class={[
						'inline-flex min-h-11 items-center rounded-card border border-line-2 px-4 text-sm font-bold transition duration-[160ms]',
						retrying
							? 'cursor-not-allowed bg-muted text-paper'
							: 'bg-card text-ink hover:bg-paper-2'
					].join(' ')}
				>
					{retrying ? 'Trying…' : 'Try again'}
				</button>
				<button
					type="button"
					onclick={handleDismiss}
					class="inline-flex min-h-11 items-center gap-1.5 rounded-card border border-transparent px-3 text-sm font-bold text-ink hover:bg-card"
				>
					Dismiss
					<X class="size-4" aria-hidden="true" />
				</button>
			</div>
		</div>
	</div>
{/if}
