<script lang="ts">
	import type { ResolvedFutureGoal } from '$lib/data';

	let { goals }: { goals: ResolvedFutureGoal[] } = $props();
</script>

{#if goals.length > 0}
	<section id="future" class="sec" aria-labelledby="future-title">
		<div class="sec-head">
			<div>
				<p class="kicker mono"><em>06</em> Future</p>
				<h2 id="future-title">Next on the bench.</h2>
			</div>
		</div>

		<div class="sheets">
			{#each goals as goal, gi (`${goal.id}\0${gi}`)}
				<article class="blueprint">
					{#if goal.timeline}
						<span class="stamp">{goal.timeline}</span>
					{/if}
					<h3 class="wrapany">{goal.title}</h3>
					<p class="wrapany">{goal.desc}</p>
					{#if goal.goals?.length}
						<ul>
							{#each goal.goals as item, gi (gi)}
								<li class="wrapany">{item}</li>
							{/each}
						</ul>
					{/if}
				</article>
			{/each}
		</div>
	</section>
{/if}
