<script lang="ts">
	import { onDestroy } from 'svelte';
	import { Check, Copy } from 'lucide-svelte';
	import Button from './Button.svelte';

	let {
		text,
		label,
		successLabel = 'Copied',
		failureLabel = 'Copy failed, select the text instead',
		class: className = ''
	}: {
		text: string;
		label: string;
		successLabel?: string;
		failureLabel?: string;
		class?: string;
	} = $props();

	let status = $state<'idle' | 'copied' | 'failed'>('idle');
	let timer: ReturnType<typeof setTimeout> | undefined;

	function resetLater() {
		if (timer) clearTimeout(timer);
		timer = setTimeout(() => {
			status = 'idle';
		}, 2000);
	}

	async function copy() {
		if (!navigator.clipboard?.writeText) {
			status = 'failed';
			return;
		}
		try {
			await navigator.clipboard.writeText(text);
			status = 'copied';
			resetLater();
		} catch {
			status = 'failed';
		}
	}

	onDestroy(() => {
		if (timer) clearTimeout(timer);
	});
</script>

<div class={['inline-flex flex-wrap items-center gap-2', className].join(' ')}>
	<Button variant="secondary" onclick={copy}>
		{#if status === 'copied'}
			<Check class="size-4" aria-hidden="true" />
			{successLabel}
		{:else}
			<Copy class="size-4" aria-hidden="true" />
			{label}
		{/if}
	</Button>
	<span class="meta" class:sr-only={status === 'idle'} role="status" aria-live="polite">
		{status === 'copied' ? successLabel : status === 'failed' ? failureLabel : ''}
	</span>
</div>
