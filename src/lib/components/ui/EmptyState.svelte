<script lang="ts">
	import Button from './Button.svelte';

	let {
		title,
		text,
		actionLabel,
		onaction
	}: {
		title: string;
		text: string;
		actionLabel: string;
		onaction: () => void;
	} = $props();
</script>

<div class="empty">
	<h2>{title}</h2>
	<p class="muted wrapany">{text}</p>
	<Button variant="secondary" onclick={onaction}>{actionLabel}</Button>
</div>
