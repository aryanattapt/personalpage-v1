<script lang="ts">
	import { resolve } from '$app/paths';
	import type { RawPersonalInfo } from '$lib/data';
	import NekotakumiLink from './NekotakumiLink.svelte';

	let { personalInfo }: { personalInfo: RawPersonalInfo } = $props();

	const year = new Date().getUTCFullYear();
	let city = $derived(personalInfo.location.split(',')[0]?.trim() || personalInfo.location);

	function backToTop() {
		window.scrollTo({ top: 0 });
		document.getElementById('main')?.focus({ preventScroll: true });
	}
</script>

<footer class="foot">
	<p>
		© {year}
		{personalInfo.name}{#if city}
			· {city}{/if}
	</p>
	<a href={resolve('/portfolio')}>Portfolio</a>
	<NekotakumiLink variant="inline" />
	<button type="button" onclick={backToTop}>Back to top</button>
</footer>
