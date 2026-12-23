<script lang="ts">
	import { resolve } from '$app/paths';
	import type { RawPersonalInfo } from '$lib/data';
	import NekotakumiLink from './NekotakumiLink.svelte';
	import ThemeToggle from './ThemeToggle.svelte';

	let { personalInfo }: { personalInfo: RawPersonalInfo } = $props();

	let displayName = $derived(personalInfo.name.trim().split(/\s+/)[0] || 'Arya');
	let logoLetter = $derived((displayName.charAt(0) || 'a').toLowerCase());
</script>

<header class="topbar">
	<a href={resolve('/')} class="logo" aria-label={`${personalInfo.name} home`}>
		<i class="logo-mark" aria-hidden="true">{logoLetter}.</i>
		{displayName}
	</a>
	<NekotakumiLink variant="chip" />
	<ThemeToggle variant="icon" />
</header>
