<script lang="ts">
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { siteContent, siteLoadStatus, refreshSiteContent } from '$lib/stores/site';
	import { syncThemeFromDom } from '$lib/stores/theme.svelte';
	import { withoutBlog, withoutFuture } from '$lib/utils/nav';
	import SkipLink from '$lib/components/layout/SkipLink.svelte';
	import StatusBanner from '$lib/components/layout/StatusBanner.svelte';
	import Spine from '$lib/components/layout/Spine.svelte';
	import TopBar from '$lib/components/layout/TopBar.svelte';
	import Dock from '$lib/components/layout/Dock.svelte';
	import MenuSheet from '$lib/components/layout/MenuSheet.svelte';
	import SiteFooter from '$lib/components/layout/SiteFooter.svelte';

	let { children } = $props();
	let site = $derived($siteContent);
	let navItems = $derived.by(() => {
		const items = withoutBlog(site.navigationItems);
		return site.futureGoals.length > 0 ? items : withoutFuture(items);
	});
	let menuOpen = $state(false);

	afterNavigate(() => {
		menuOpen = false;
	});

	onMount(() => {
		syncThemeFromDom();
		void refreshSiteContent();
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<SkipLink />

<div class="shell">
	<Spine items={navItems} personalInfo={site.personalInfo} />

	<div class="main-column">
		<TopBar personalInfo={site.personalInfo} />
		<StatusBanner status={$siteLoadStatus} onretry={() => refreshSiteContent()} />
		<main id="main" tabindex="-1" class="flex-1">
			<div class="main-pad">{@render children()}</div>
		</main>
		<div class="main-pad">
			<SiteFooter personalInfo={site.personalInfo} />
		</div>
	</div>
</div>

<Dock {menuOpen} onmenu={() => (menuOpen = true)} />
<MenuSheet
	items={navItems}
	open={menuOpen}
	onclose={() => (menuOpen = false)}
	personalInfo={site.personalInfo}
/>
