<script lang="ts">
	import { onDestroy, untrack } from 'svelte';
	import { Search, X } from 'lucide-svelte';
	import Chip from './Chip.svelte';

	let {
		q = $bindable(''),
		sort = $bindable('newest'),
		selected = $bindable('All'),
		options,
		groupLabel,
		sortOptions,
		placeholder,
		idPrefix
	}: {
		q?: string;
		sort?: string;
		selected?: string;
		options: string[];
		groupLabel: string;
		sortOptions: Array<{ value: string; label: string }>;
		placeholder: string;
		idPrefix: string;
	} = $props();

	let searchId = $derived(`${idPrefix}-search`);
	let sortId = $derived(`${idPrefix}-sort`);

	let text = $state(q);
	let timer: ReturnType<typeof setTimeout> | undefined;

	$effect(() => {
		const external = q;
		untrack(() => {
			if (external !== text) text = external;
		});
	});

	function handleInput(event: Event) {
		const value = (event.currentTarget as HTMLInputElement).value;
		text = value;
		if (timer) clearTimeout(timer);
		timer = setTimeout(() => {
			q = text;
		}, 150);
	}

	function clearSearch() {
		if (timer) clearTimeout(timer);
		text = '';
		q = '';
	}

	onDestroy(() => {
		if (timer) clearTimeout(timer);
	});
</script>

<div class="filters">
	<div class="field">
		<label class="mono" for={searchId}>Search</label>
		<div class="relative">
			<Search
				class="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
				aria-hidden="true"
			/>
			<input
				id={searchId}
				type="search"
				enterkeyhint="search"
				value={text}
				oninput={handleInput}
				{placeholder}
				class="pr-12 pl-10"
			/>
			{#if text}
				<button
					type="button"
					aria-label="Clear search"
					onclick={clearSearch}
					class="absolute top-1/2 right-1 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-sm text-muted hover:text-ink"
				>
					<X class="size-4" aria-hidden="true" />
				</button>
			{/if}
		</div>
	</div>

	<div class="field">
		<label class="mono" for={sortId}>Sort by</label>
		<select id={sortId} bind:value={sort}>
			{#each sortOptions as option (option.value)}
				<option value={option.value}>{option.label}</option>
			{/each}
		</select>
	</div>

	<div class="chips" role="group" aria-label={groupLabel}>
		{#each options as option (option)}
			<Chip
				as="button"
				label={option}
				pressed={selected === option}
				onclick={() => (selected = option)}
			/>
		{/each}
	</div>
</div>
