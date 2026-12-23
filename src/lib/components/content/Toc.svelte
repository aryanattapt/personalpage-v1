<script lang="ts">
	let {
		headings
	}: {
		headings: Array<{ id: string; text: string }>;
	} = $props();

	let activeId = $state('');

	$effect(() => {
		const entries = headings;
		activeId = entries[0]?.id ?? '';
		if (entries.length < 3 || typeof IntersectionObserver === 'undefined') return;
		const observer = new IntersectionObserver(
			(observed) => {
				for (const entry of observed) {
					if (entry.isIntersecting) activeId = entry.target.id;
				}
			},
			{ rootMargin: '-20% 0px -65% 0px', threshold: 0 }
		);
		for (const entry of entries) {
			const element = document.getElementById(entry.id);
			if (element) observer.observe(element);
		}
		return () => observer.disconnect();
	});
</script>

{#if headings.length >= 3}
	<aside class="sticky top-24 hidden self-start xl:block" aria-label="On this page">
		<p class="meta">On this page</p>
		<nav aria-label="Table of contents" class="mt-3">
			<ul class="space-y-2">
				{#each headings as heading (heading.id)}
					<li
						class={[
							'border-l-2 pl-3 text-sm leading-snug',
							heading.id === activeId
								? 'border-ink text-ink'
								: 'text-ink-3 border-transparent hover:text-ink'
						].join(' ')}
					>
						<a href={`#${heading.id}`} class="transition-colors duration-[150ms]">
							{heading.text}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</aside>
{/if}
