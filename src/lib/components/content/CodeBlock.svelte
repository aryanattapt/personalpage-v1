<script lang="ts">
	import CopyButton from '$lib/components/ui/CopyButton.svelte';

	let { value }: { value: string } = $props();
</script>

<figure
	class="my-8 overflow-hidden rounded-card border-[1.5px] border-ink bg-ink text-paper"
	data-surface="ink"
>
	<figcaption class="flex items-center justify-between gap-4 border-b border-paper/15 px-4 py-2">
		<span class="meta">Code</span>
		<CopyButton text={value} label="Copy" successLabel="Copied" />
	</figcaption>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div class="scroll-x p-4" tabindex="0" role="region" aria-label="Code sample">
		<pre class="font-mono text-[0.9375rem] leading-[1.65]"><code>{value}</code></pre>
	</div>
</figure>
