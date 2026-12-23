<script lang="ts">
	import type { RawTechStack } from '$lib/data';

	let {
		techStacks,
		skills
	}: {
		techStacks: RawTechStack[];
		skills: string[];
	} = $props();

	let groups = $derived.by(() => {
		const categories = [...new Set(techStacks.map((tech) => tech.category))];
		return categories.map((category) => ({
			category,
			items: techStacks.filter((tech) => tech.category === category).map((tech) => tech.name)
		}));
	});
</script>

<section id="skills" class="sec" aria-labelledby="skills-title">
	<div class="sec-head">
		<div>
			<p class="kicker mono"><em>05</em> Skills</p>
			<h2 id="skills-title">On the pegboard.</h2>
		</div>
	</div>

	{#if groups.length > 0}
		<div class="board">
			{#each groups as group (group.category)}
				<div class="shelf">
					<h3>
						<span class="wrapany">{group.category}</span>
						<span>{group.items.length}</span>
					</h3>
					<ul>
						{#each group.items as item, i (`${item}\0${i}`)}
							<li class="wrapany">{item}</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	{/if}

	{#if skills.length > 0}
		<div class="principles">
			<h3>How I work</h3>
			<ol>
				{#each skills as skill, i (`${skill}\0${i}`)}
					<li class="wrapany">{skill}</li>
				{/each}
			</ol>
		</div>
	{/if}
</section>
