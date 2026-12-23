<script lang="ts">
	import { page } from '$app/state';
	import ErrorView from '$lib/components/ui/ErrorView.svelte';

	let status = $derived(page.status);
	let message = $derived(page.error?.message ?? '');
	let isBlog = $derived(status === 404 && /^\/blog(?:\/|$)/.test(page.url.pathname));
	let kind = $derived.by((): 'page' | 'blog' => (isBlog ? 'blog' : 'page'));
</script>

<ErrorView {status} {kind} {message} noindex={status === 404} />
