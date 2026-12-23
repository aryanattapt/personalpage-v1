<script lang="ts">
	import { ArrowRight, Download } from 'lucide-svelte';
	import type { RawPersonalInfo, ResolvedExperience } from '$lib/data';
	import { contentDefaults } from '$lib/data';
	import { safeUrl } from '$lib/utils/url';
	import Button from '$lib/components/ui/Button.svelte';
	import IdBadge from './IdBadge.svelte';

	let {
		personalInfo,
		experience
	}: {
		personalInfo: RawPersonalInfo;
		experience: ResolvedExperience[];
	} = $props();

	const jakartaTime = new Intl.DateTimeFormat('en-GB', {
		hour: '2-digit',
		minute: '2-digit',
		hourCycle: 'h23',
		timeZone: 'Asia/Jakarta'
	});

	let now = $state<Date | null>(null);
	let availability = $derived((personalInfo.availability ?? contentDefaults.availability).trim());
	let showsJakarta = $derived(personalInfo.location.toLowerCase().includes('jakarta'));
	let cvHref = $derived(safeUrl(personalInfo.cvFile) ?? '');
	let roleParts = $derived.by(() => {
		const role = personalInfo.role;
		const index = role.lastIndexOf(' & ');
		if (index < 0) return null;
		const after = role.slice(index + 3).trim();
		if (!after) return null;
		return { before: role.slice(0, index + 3), after };
	});

	$effect(() => {
		if (!showsJakarta) return;
		now = new Date();
		const timer = setInterval(() => {
			now = new Date();
		}, 30_000);
		return () => clearInterval(timer);
	});
</script>

<section class="hero" aria-labelledby="hero-title">
	<div class="min-w-0">
		<p class="status mono">
			{#if availability}
				<span class="dot" aria-hidden="true"></span>
				<span class="wrapany">{availability}</span>
			{/if}
			{#if personalInfo.location}
				<span class="wrapany">{personalInfo.location}</span>
			{/if}
			{#if showsJakarta}
				<span class="inline-block min-w-[4.5rem]"
					>{#if now}{jakartaTime.format(now)} WIB{/if}</span
				>
			{/if}
		</p>

		<h1 id="hero-title">
			<small>Hi, I'm</small>
			<span class="wrapany">{personalInfo.name}.</span>
		</h1>

		<p class="hero-role wrapany">
			{#if roleParts}
				{roleParts.before}<mark>{roleParts.after}</mark>
			{:else}
				{personalInfo.role}
			{/if}
		</p>

		{#if personalInfo.bio}
			<p class="wrapany mt-4 max-w-[46ch] text-[16px] leading-relaxed text-muted">
				{personalInfo.bio}
			</p>
		{/if}

		<div class="actions">
			<Button variant="primary" href="#contact">
				Let's talk
				<ArrowRight class="size-4" aria-hidden="true" />
			</Button>
			{#if cvHref}
				<Button variant="secondary" href={cvHref} download>
					<Download class="size-4" aria-hidden="true" />
					Download CV
				</Button>
			{/if}
		</div>
	</div>

	<IdBadge {personalInfo} {experience} />
</section>
