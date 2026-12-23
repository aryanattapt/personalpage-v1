<script lang="ts">
	import type { ResolvedExperience } from '$lib/data';

	let {
		role,
		number,
		toneClass
	}: {
		role: ResolvedExperience;
		number: number;
		toneClass: string;
	} = $props();
</script>

<li class={['role', toneClass].join(' ')}>
	<div class="min-w-0">
		<span class="num">{number}</span>
		<h3 class="wrapany">{role.role}</h3>
		<p class="wrapany mt-1 text-muted">{role.company}</p>
		<p class="mono wrapany mt-1.5 text-muted">{role.duration}</p>
	</div>
	<div class="min-w-0">
		{#if role.achievements?.length}
			<ul class="done">
				{#each role.achievements as achievement, ai (ai)}
					<li class="wrapany">{achievement}</li>
				{/each}
			</ul>
		{:else if role.desc}
			<p class="wrapany text-muted">{role.desc}</p>
		{/if}
		{#if role.techStack?.length}
			<ul class="tags">
				{#each role.techStack as tech, ti (tech + ti)}
					<li class="tag">{tech}</li>
				{/each}
			</ul>
		{/if}
	</div>
</li>
