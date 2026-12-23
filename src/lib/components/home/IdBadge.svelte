<script lang="ts">
	import { onMount } from 'svelte';
	import type { RawPersonalInfo, ResolvedExperience } from '$lib/data';
	import { safeUrl } from '$lib/utils/url';
	import { initialsFor } from '$lib/utils/format';

	let {
		personalInfo,
		experience
	}: {
		personalInfo: RawPersonalInfo;
		experience: ResolvedExperience[];
	} = $props();

	let src = $derived(safeUrl(personalInfo.profileImage) ?? '');
	let failedSrc = $state<string | null>(null);
	let imgEl = $state<HTMLImageElement | null>(null);

	let current = $derived(experience.find((entry) => entry.current) ?? experience[0] ?? null);
	let nowText = $derived.by(() => {
		if (!current) return '';
		return [current.role, current.company].filter(Boolean).join(', ');
	});
	let since = $derived.by(() => {
		if (!current) return '';
		return current.duration.split(/\s*[-–—]\s*/)[0]?.trim() ?? '';
	});
	let based = $derived(personalInfo.location);
	let monogram = $derived.by(() => {
		const value = initialsFor(personalInfo.name || 'A');
		if (value === '?') return 'A.';
		return value.length === 1 ? `${value}.` : value;
	});

	onMount(() => {
		if (imgEl && imgEl.complete && imgEl.naturalWidth === 0) failedSrc = src;
	});
</script>

<div class="badge-wrap">
	<span class="strap" aria-hidden="true"></span>
	<aside class="badge" aria-label="At a glance">
		<div class="photo">
			{#if src && failedSrc !== src}
				<img
					bind:this={imgEl}
					{src}
					alt={`Portrait of ${personalInfo.name}`}
					fetchpriority="high"
					decoding="async"
					referrerpolicy="no-referrer"
					onerror={() => (failedSrc = src)}
				/>
			{:else}
				<span aria-hidden="true">{monogram}</span>
			{/if}
		</div>
		<h2 class="wrapany">{personalInfo.name}</h2>
		{#if nowText || since || based}
			<dl>
				{#if nowText}
					<div>
						<dt class="mono">Now</dt>
						<dd class="wrapany">{nowText}</dd>
					</div>
				{/if}
				{#if since}
					<div>
						<dt class="mono">Since</dt>
						<dd class="wrapany">{since}</dd>
					</div>
				{/if}
				{#if based}
					<div>
						<dt class="mono">Based</dt>
						<dd class="wrapany">{based}</dd>
					</div>
				{/if}
			</dl>
		{/if}
	</aside>
</div>
