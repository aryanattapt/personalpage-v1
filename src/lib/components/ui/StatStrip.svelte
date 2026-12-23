<script lang="ts">
	let {
		stats
	}: {
		stats: Array<{ label: string; value: string }>;
	} = $props();
</script>

{#if stats.length > 0}
	<dl class="stubs">
		{#each stats as stat, i (stat.label + i)}
			<div>
				<dt>{stat.label}</dt>
				<dd>{stat.value}</dd>
			</div>
		{/each}
	</dl>
{/if}
