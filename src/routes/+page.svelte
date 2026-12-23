<script lang="ts">
	import { siteContent } from '$lib/stores/site';
	import { contentDefaults } from '$lib/data';
	import HeroSection from '$lib/components/home/HeroSection.svelte';
	import QuoteBand from '$lib/components/home/QuoteBand.svelte';
	import ProjectDrawer from '$lib/components/home/ProjectDrawer.svelte';
	import ExperienceSection from '$lib/components/home/ExperienceSection.svelte';
	import SkillsSection from '$lib/components/home/SkillsSection.svelte';
	import FutureSection from '$lib/components/home/FutureSection.svelte';
	import ContactSection from '$lib/components/home/ContactSection.svelte';

	let site = $derived($siteContent);
	let tagline = $derived(
		site.personalInfo.tagline?.trim() ? site.personalInfo.tagline : contentDefaults.tagline
	);
</script>

<svelte:head>
	<title>Arya | Software Engineer & Backend Developer</title>
	<meta
		name="description"
		content="Arya | Software Engineer & Backend Developer. Portfolio and experience building reliable backend systems and automation."
	/>
	<meta property="og:title" content="Arya | Software Engineer & Backend Developer" />
	<meta
		property="og:description"
		content="Portfolio and experience building reliable backend systems and automation."
	/>
	<meta property="og:type" content="website" />
</svelte:head>

<HeroSection personalInfo={site.personalInfo} experience={site.experience} />
<QuoteBand {tagline} />
<ProjectDrawer projects={site.portfolioProjects} />
<ExperienceSection experience={site.experience} />
<SkillsSection techStacks={site.techStacks} skills={site.skills} />
<FutureSection goals={site.futureGoals} />
<ContactSection personalInfo={site.personalInfo} />
