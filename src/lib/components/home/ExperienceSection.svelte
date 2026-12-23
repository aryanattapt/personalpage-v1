<script lang="ts">
	import type { ResolvedExperience } from '$lib/data';
	import { parseDuration, type YearRange } from '$lib/utils/duration';
	import ExperienceChart from './ExperienceChart.svelte';
	import RoleCard from './RoleCard.svelte';

	let { experience }: { experience: ResolvedExperience[] } = $props();

	const axisEnd = new Date().getUTCFullYear() + 1;
	const toneClasses = ['f1', 'f2', 'f3'] as const;

	let parsed = $derived(
		experience.map((role, index) => ({
			role,
			index,
			range: parseDuration(role.duration, axisEnd)
		}))
	);
	let allValid = $derived(experience.length >= 2 && parsed.every((entry) => entry.range !== null));

	let ordered = $derived.by(() => {
		if (allValid) {
			return [...parsed].sort(
				(a, b) => (a.range?.start ?? 0) - (b.range?.start ?? 0) || a.index - b.index
			);
		}
		return [...parsed].reverse();
	});

	let numbered = $derived(
		ordered.map((entry, i) => ({
			role: entry.role,
			range: entry.range,
			number: i + 1,
			toneClass: toneClasses[i % toneClasses.length]
		}))
	);

	let cardEntries = $derived([...numbered].reverse());

	let chartEntries = $derived.by(() => {
		const result: Array<{
			role: ResolvedExperience;
			range: YearRange;
			number: number;
			toneClass: string;
		}> = [];
		if (!allValid) return result;
		for (const entry of numbered) {
			if (entry.range) {
				result.push({
					role: entry.role,
					range: entry.range,
					number: entry.number,
					toneClass: entry.toneClass
				});
			}
		}
		return result;
	});

	let startYear = $derived.by(() => {
		if (chartEntries.length === 0) return axisEnd - 1;
		return Math.floor(Math.min(...chartEntries.map((entry) => entry.range.start)));
	});
</script>

<section id="experience" class="sec" aria-labelledby="experience-title">
	<div class="sec-head">
		<div>
			<p class="kicker mono"><em>04</em> Experience</p>
			<h2 id="experience-title">Service record.</h2>
		</div>
	</div>

	{#if chartEntries.length >= 2}
		<ExperienceChart entries={chartEntries} {startYear} endYear={axisEnd} />
	{/if}

	<ol class="roles">
		{#each cardEntries as entry (entry.role.role + entry.role.duration + entry.number)}
			<RoleCard role={entry.role} number={entry.number} toneClass={entry.toneClass} />
		{/each}
	</ol>
</section>
