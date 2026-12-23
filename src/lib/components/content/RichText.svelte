<script lang="ts">
	import { resolve } from '$app/paths';
	import { parseInline } from '$lib/content/inline';

	let { value }: { value: string } = $props();
	let tokens = $derived(parseInline(value));
</script>

{#each tokens as t, i (i)}{#if t.type === 'text'}{t.value}{:else if t.type === 'strong'}<strong
			class="font-semibold text-ink">{t.value}</strong
		>{:else if t.type === 'code'}<code
			class="rounded-chip bg-paper-2 px-1.5 py-0.5 font-mono text-[0.9em] text-ink">{t.value}</code
		>{:else if t.external}<a
			href={t.href}
			target="_blank"
			rel="external noopener noreferrer"
			class="link-u text-sambal-deep">{t.label}<span class="sr-only"> (opens in a new tab)</span></a
		>{:else}<a href={resolve(t.href as '/')} class="link-u text-sambal-deep">{t.label}</a
		>{/if}{/each}
