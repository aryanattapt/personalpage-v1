<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import type { RawPersonalInfo, ResolvedNavigationItem } from '$lib/data';
	import { navState } from '$lib/stores/nav.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import NekotakumiLink from './NekotakumiLink.svelte';
	import ThemeToggle from './ThemeToggle.svelte';

	let {
		items,
		personalInfo
	}: {
		items: ResolvedNavigationItem[];
		personalInfo: RawPersonalInfo;
	} = $props();

	let currentPath = $derived(page.url.pathname);
	let isHome = $derived(currentPath === '/');
	let displayName = $derived(personalInfo.name.trim().split(/\s+/)[0] || 'Arya');
	let logoLetter = $derived((displayName.charAt(0) || 'a').toLowerCase());
	let contactItem = $derived(items.find((item) => item.id === 'contact'));
	let contactHref = $derived(resolve((contactItem?.path ?? '/#contact') as '/'));

	function isPageActive(path: string) {
		return currentPath === path || currentPath.startsWith(`${path}/`);
	}

	function numberFor(index: number) {
		return String(index + 1).padStart(2, '0');
	}

	$effect(() => {
		const pathname = currentPath;
		if (pathname !== '/') {
			navState.activeSection = '';
			return;
		}
		const ids = items
			.filter((item) => item.path.startsWith('/#'))
			.map((item) => item.path.slice(2));
		if (ids.length === 0 || typeof IntersectionObserver === 'undefined') return;

		const elements = [
			...new Set(
				ids
					.map((id) => document.getElementById(id))
					.filter((element): element is HTMLElement => Boolean(element))
			)
		].sort((a, b) =>
			a === b ? 0 : a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
		);
		if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

		const atBottom = () =>
			window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

		const update = () => {
			if (atBottom()) {
				navState.activeSection = 'contact';
				return;
			}
			const probe = window.innerHeight * 0.15;
			let next = '';
			for (const element of elements) {
				const rect = element.getBoundingClientRect();
				if (rect.top <= probe && rect.bottom > probe) {
					next = element.id;
					break;
				}
				if (rect.top <= probe) next = element.id;
			}
			navState.activeSection = next;
		};

		const observer = new IntersectionObserver(update, {
			rootMargin: '-15% 0px -80% 0px',
			threshold: 0
		});
		for (const element of elements) observer.observe(element);
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update, { passive: true });
		update();
		return () => {
			observer.disconnect();
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	});
</script>

<aside class="spine" aria-label="Site">
	<a href={resolve('/')} class="spine-logo" aria-label={`${personalInfo.name} home`}>
		<i class="logo-mark" aria-hidden="true">{logoLetter}.</i>
		<span>
			{displayName}
			<small>Software engineer</small>
		</span>
	</a>

	<nav aria-label="Primary" class="spine-nav">
		<ul>
			{#each items as item, i (`${item.id}\0${i}`)}
				{@const inPage = item.path.startsWith('/#')}
				{@const active = inPage
					? isHome && navState.activeSection === item.path.slice(2)
					: isPageActive(item.path)}
				<li>
					<a
						href={resolve(item.path as '/')}
						aria-current={active ? (inPage ? 'location' : 'page') : undefined}
					>
						<b>{numberFor(i)}</b>
						{item.label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<NekotakumiLink variant="card" />

	<div class="spine-foot">
		<ThemeToggle variant="full" />
		<Button variant="primary" href={contactHref} class="w-full">Let's talk</Button>
	</div>
</aside>
