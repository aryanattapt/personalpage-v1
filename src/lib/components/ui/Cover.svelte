<script lang="ts">
	import { initialsFor } from '$lib/utils/format';
	import { toneFor } from '$lib/utils/tone';

	let {
		title = 'Project',
		category = '',
		image,
		class: className = ''
	}: {
		title?: string;
		category?: string;
		image?: string;
		class?: string;
	} = $props();

	let failedSrc = $state<string | null>(null);
	let tone = $derived(toneFor(category));
	let initials = $derived(initialsFor(title));
</script>

<div class={['cover', tone, className].join(' ')} aria-hidden="true">
	{#if image && failedSrc !== image}
		<img
			src={image}
			alt=""
			class="h-full w-full object-cover"
			loading="lazy"
			decoding="async"
			referrerpolicy="no-referrer"
			onerror={() => (failedSrc = image ?? null)}
		/>
	{:else}
		<span>{initials}</span>
	{/if}
</div>
