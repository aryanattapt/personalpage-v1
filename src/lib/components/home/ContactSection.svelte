<script lang="ts">
	import { ExternalLink, Mail, Phone } from 'lucide-svelte';
	import type { RawPersonalInfo } from '$lib/data';
	import { safeUrl } from '$lib/utils/url';
	import { mailtoUrl, telUrl, whatsappUrl } from '$lib/utils/format';
	import Button from '$lib/components/ui/Button.svelte';
	import CopyButton from '$lib/components/ui/CopyButton.svelte';

	let { personalInfo }: { personalInfo: RawPersonalInfo } = $props();

	let emailHref = $derived(mailtoUrl(personalInfo.email));
	let phoneHref = $derived(telUrl(personalInfo.phone));
	let waHref = $derived(whatsappUrl(personalInfo.phone));
	let cvHref = $derived(safeUrl(personalInfo.cvFile) ?? '');
	let showsPostmark = $derived(personalInfo.location.toLowerCase().includes('jakarta'));
	let emailParts = $derived.by(() => {
		const email = personalInfo.email;
		const at = email.indexOf('@');
		if (at < 0) return { local: email, domain: '' };
		return { local: email.slice(0, at + 1), domain: email.slice(at + 1) };
	});
</script>

<section id="contact" class="sec" aria-labelledby="contact-title">
	<div class="postcard">
		<span class="airmail" aria-hidden="true"></span>

		<div class="pc-a">
			<p class="kicker mono"><em>07</em> Contact</p>
			<h2 id="contact-title">Send a postcard.</h2>
			<p>Have a backend, integration or automation problem? Email is the best way to start.</p>

			<div class="actions">
				{#if emailHref}
					<Button variant="primary" href={emailHref} rel="external">
						<Mail class="size-4" aria-hidden="true" />
						Email me
					</Button>
				{/if}
				{#if personalInfo.email}
					<CopyButton
						text={personalInfo.email}
						label="Copy email"
						successLabel="Email copied"
						failureLabel="Copy failed, select the text instead"
					/>
				{/if}
			</div>
		</div>

		<div class="pc-b">
			{#if showsPostmark}
				<div class="postmark" aria-hidden="true">JKT<br />ID</div>
			{/if}

			<div class="addr">
				{#if personalInfo.email}
					<div>
						<p class="mono muted">Email</p>
						{#if emailHref}
							<a class="email wrapany" href={emailHref} rel="external"
								>{emailParts.local}{#if emailParts.domain}<wbr />{emailParts.domain}{/if}</a
							>
						{:else}
							<p class="email wrapany">
								{emailParts.local}{#if emailParts.domain}<wbr />{emailParts.domain}{/if}
							</p>
						{/if}
					</div>
				{/if}

				{#if personalInfo.phone}
					<div>
						<p class="mono muted">Phone</p>
						<p class="wrapany">{personalInfo.phone}</p>
						<div class="flex flex-wrap gap-x-4">
							{#if phoneHref}
								<a class="link" href={phoneHref} rel="external">
									<Phone class="size-4" aria-hidden="true" />
									Call
								</a>
							{/if}
							{#if waHref}
								<a class="link" href={waHref} target="_blank" rel="external noopener noreferrer">
									WhatsApp
									<ExternalLink class="size-4" aria-hidden="true" />
									<span class="sr-only"> (opens in a new tab)</span>
								</a>
							{/if}
						</div>
					</div>
				{/if}

				{#if personalInfo.location}
					<div>
						<p class="mono muted">Based in</p>
						<p class="wrapany">{personalInfo.location}</p>
					</div>
				{/if}

				{#if cvHref}
					<div>
						<a class="link" href={cvHref} download rel="external">Download CV</a>
					</div>
				{/if}
			</div>
		</div>
	</div>
</section>
