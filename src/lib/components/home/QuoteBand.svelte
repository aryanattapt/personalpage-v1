<script lang="ts">
	let { tagline }: { tagline: string } = $props();

	const phrase = 'empower human potential';

	let parts = $derived.by(() => {
		const index = tagline.indexOf(phrase);
		if (index < 0) return null;
		return {
			before: tagline.slice(0, index),
			after: tagline.slice(index + phrase.length)
		};
	});
</script>

<section id="about" class="about" aria-label="About">
	<p class="kicker mono"><em>01</em> About</p>
	<blockquote class="wrapany">
		{#if parts}
			{parts.before}<mark>{phrase}</mark>{parts.after}
		{:else}
			{tagline}
		{/if}
	</blockquote>
</section>
