<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { Folder, Home, Mail, Menu } from 'lucide-svelte';
	import { navState } from '$lib/stores/nav.svelte';

	let {
		menuOpen = false,
		onmenu
	}: {
		menuOpen?: boolean;
		onmenu: () => void;
	} = $props();

	let currentPath = $derived(page.url.pathname);
	let contactActive = $derived(currentPath === '/' && navState.activeSection === 'contact');
	let homeActive = $derived(currentPath === '/' && !contactActive);
	let portfolioActive = $derived(
		currentPath === '/portfolio' || currentPath.startsWith('/portfolio/')
	);
</script>

<nav class="dock" aria-label="Quick">
	<a href={resolve('/')} aria-current={homeActive ? 'location' : undefined}>
		<Home class="size-[19px]" aria-hidden="true" />
		Home
	</a>
	<a href={resolve('/portfolio')} aria-current={portfolioActive ? 'page' : undefined}>
		<Folder class="size-[19px]" aria-hidden="true" />
		Portfolio
	</a>
	<a href={resolve('/#contact')} aria-current={contactActive ? 'location' : undefined}>
		<Mail class="size-[19px]" aria-hidden="true" />
		Contact
	</a>
	<button
		type="button"
		aria-haspopup="dialog"
		aria-expanded={menuOpen}
		aria-controls="menu-sheet"
		onclick={onmenu}
	>
		<Menu class="size-[19px]" aria-hidden="true" />
		Menu
	</button>
</nav>
