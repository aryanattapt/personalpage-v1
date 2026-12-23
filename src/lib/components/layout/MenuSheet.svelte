<script lang="ts">
	import { tick } from 'svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { X } from 'lucide-svelte';
	import type { RawPersonalInfo, ResolvedNavigationItem } from '$lib/data';
	import { navState } from '$lib/stores/nav.svelte';
	import { safeUrl } from '$lib/utils/url';
	import Button from '$lib/components/ui/Button.svelte';
	import NekotakumiLink from './NekotakumiLink.svelte';

	let {
		items,
		open,
		onclose,
		personalInfo
	}: {
		items: ResolvedNavigationItem[];
		open: boolean;
		onclose: () => void;
		personalInfo: RawPersonalInfo;
	} = $props();

	let panel = $state<HTMLDivElement | null>(null);
	let closeButton = $state<HTMLButtonElement | null>(null);
	let previouslyFocused: HTMLElement | null = null;

	let currentPath = $derived(page.url.pathname);
	let contactItem = $derived(items.find((item) => item.id === 'contact'));
	let contactHref = $derived(resolve((contactItem?.path ?? '/#contact') as '/'));
	let cvHref = $derived(safeUrl(personalInfo.cvFile) ?? '');

	function isActive(item: ResolvedNavigationItem) {
		if (item.path.startsWith('/#')) {
			return currentPath === '/' && navState.activeSection === item.path.slice(2);
		}
		return currentPath === item.path || currentPath.startsWith(`${item.path}/`);
	}

	function numberFor(index: number) {
		return String(index + 1).padStart(2, '0');
	}

	$effect(() => {
		if (!open) return;

		previouslyFocused =
			document.activeElement instanceof HTMLElement ? document.activeElement : null;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		tick().then(() => closeButton?.focus());

		const media = window.matchMedia('(min-width: 1024px)');
		const onMediaChange = (event: MediaQueryListEvent) => {
			if (event.matches) onclose();
		};
		media.addEventListener('change', onMediaChange);

		function onKeydown(event: KeyboardEvent) {
			if (event.key === 'Escape') {
				event.preventDefault();
				onclose();
				return;
			}
			if (event.key !== 'Tab' || !panel) return;
			const focusables = Array.from(
				panel.querySelectorAll<HTMLElement>(
					'a[href], button:not([disabled]), select, textarea, input'
				)
			).filter((element) => !element.hasAttribute('hidden'));
			if (focusables.length === 0) {
				event.preventDefault();
				return;
			}
			const first = focusables[0];
			const last = focusables[focusables.length - 1];
			const active = document.activeElement;
			if (event.shiftKey && active === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && active === last) {
				event.preventDefault();
				first.focus();
			} else if (active instanceof Node && !panel.contains(active)) {
				event.preventDefault();
				first.focus();
			}
		}

		document.addEventListener('keydown', onKeydown);

		return () => {
			document.body.style.overflow = previousOverflow;
			media.removeEventListener('change', onMediaChange);
			document.removeEventListener('keydown', onKeydown);
			previouslyFocused?.focus();
		};
	});
</script>

{#if open}
	<button type="button" class="scrim" tabindex="-1" aria-label="Close menu" onclick={onclose}
	></button>
	<div
		id="menu-sheet"
		bind:this={panel}
		role="dialog"
		aria-modal="true"
		aria-labelledby="menu-sheet-title"
		class="sheet-menu lg:hidden"
	>
		<div class="sheet-grip" aria-hidden="true"></div>
		<div class="sheet-head">
			<h2 id="menu-sheet-title">Menu</h2>
			<button
				bind:this={closeButton}
				type="button"
				class="icon-btn"
				aria-label="Close menu"
				onclick={onclose}
			>
				<X class="size-[1.15rem]" aria-hidden="true" />
			</button>
		</div>

		<nav aria-label="All pages" class="sheet-nav">
			<ul>
				{#each items as item, i (`${item.id}\0${i}`)}
					<li>
						<a
							href={resolve(item.path as '/')}
							onclick={onclose}
							aria-current={isActive(item)
								? item.path.startsWith('/#')
									? 'location'
									: 'page'
								: undefined}
						>
							<b>{numberFor(i)}</b>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<NekotakumiLink variant="card" class="mx-0.5 my-3" />

		<div class="sheet-row">
			{#if cvHref}
				<Button variant="secondary" href={cvHref} download class="w-full">Download CV</Button>
			{/if}
			<Button variant="primary" href={contactHref} onclick={onclose} class="w-full">
				Let's talk
			</Button>
		</div>
	</div>
{/if}
