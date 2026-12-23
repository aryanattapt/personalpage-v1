<script lang="ts">
	import type { ResolvedExperience } from '$lib/data';
	import type { YearRange } from '$lib/utils/duration';

	let {
		entries,
		startYear,
		endYear
	}: {
		entries: Array<{
			role: ResolvedExperience;
			range: YearRange;
			number: number;
			toneClass: string;
		}>;
		startYear: number;
		endYear: number;
	} = $props();

	let span = $derived(Math.max(1, endYear - startYear));
	let years = $derived(Array.from({ length: span }, (_, i) => startYear + i));
	let label = $derived(
		`Timeline ${startYear} to ${endYear}: ${entries
			.map(
				(entry) =>
					`${entry.number} ${entry.role.role} at ${entry.role.company}, ${entry.role.duration}`
			)
			.join('; ')}`
	);

	function leftPct(range: YearRange) {
		const start = Math.max(startYear, Math.min(range.start, endYear));
		return ((start - startYear) / span) * 100;
	}

	function widthPct(range: YearRange) {
		const start = Math.max(startYear, Math.min(range.start, endYear));
		const end = Math.max(start, Math.min(range.end, endYear));
		return ((end - start) / span) * 100;
	}

	function shortRole(role: string) {
		return role.split(' ')[0] ?? role;
	}
</script>

<div class="track" role="img" aria-label={label}>
	<div class="lanes" aria-hidden="true">
		{#each entries as entry (entry.number)}
			<div class="lane">
				<span
					class={['bar', entry.toneClass].join(' ')}
					style:left={`min(${leftPct(entry.range)}%, calc(100% - 26px))`}
					style:width={`max(${widthPct(entry.range)}%, 26px)`}
				>
					<b>
						{#if widthPct(entry.range) >= 18}
							{entry.number} · {shortRole(entry.role.role)}
						{:else}
							{entry.number}
						{/if}
					</b>
				</span>
			</div>
		{/each}
	</div>
	<div
		class="years"
		style={`grid-template-columns: repeat(${years.length}, minmax(0, 1fr));`}
		aria-hidden="true"
	>
		{#each years as year (year)}
			<span>'{String(year).slice(-2)}</span>
		{/each}
	</div>
</div>
