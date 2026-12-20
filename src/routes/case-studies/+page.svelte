<script>
	import { flip } from 'svelte/animate';
	import { fade } from 'svelte/transition';
	import { prefersReducedMotion } from 'svelte/motion';
	import WorkCard from '#lib/components/WorkCard.svelte';
	import Pills from '#lib/components/Pills.svelte';
	import Contact from '#lib/components/Contact.svelte';

	let { data } = $props();

	const still = $derived(prefersReducedMotion.current);

	const groups = [
		{ key: 'crm', label: 'CRM systems', color: '#4c9cf8', match: /salesforce|hubspot|crm/i },
		{
			key: 'auto',
			label: 'Workflow automation',
			color: '#a37cf0',
			match: /n8n|airtable|automation|make|zapier/i
		},
		{ key: 'ai', label: 'AI systems', color: '#ec6fa0', match: /\bai\b|multilingual|claude|agent/i }
	];

	let active = $state(null);
	const current = $derived(groups.find((g) => g.key === active));
	const shown = $derived(
		current ? data.work.filter((w) => current.match.test(`${w.label} ${w.title}`)) : data.work
	);

	const title = 'Automation & GTM Case Studies | Zion Gonet';
	const description =
		'Case studies from automation and GTM builds: the problem, what I built and what changed after it went live.';
	const imageAlt =
		"Things I've built, and the number each one was built to move. Case studies by Zion Gonet.";

	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{
				'@type': 'ListItem',
				position: 1,
				name: 'Home',
				item: 'https://www.automationzion.com/'
			},
			{ '@type': 'ListItem', position: 2, name: 'Case Studies' }
		]
	});
	const jsonLdScriptTag = '<scr' + 'ipt type="application/ld+json">' + jsonLd + '</scr' + 'ipt>';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="https://www.automationzion.com/case-studies" />
	<meta property="og:title" content={title} />
	<meta property="og:site_name" content="AutomationZion" />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="en_US" />
	<meta property="og:url" content="https://www.automationzion.com/case-studies" />
	<meta property="og:image" content="https://www.automationzion.com/og/og-case-studies.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={imageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content="https://www.automationzion.com/og/og-case-studies.png" />
	<meta name="twitter:image:alt" content={imageAlt} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static JSON.stringify output, not user input -->
	{@html jsonLdScriptTag}
</svelte:head>
<section class="hero col wide">
	<p class="hi kicker">
		<span class="kchip" aria-hidden="true"><i></i><i></i></span>Systems and builds
	</p>
	<h1 class="title">
		Things I've built, <span class="soft">and the number each one was built to move.</span>
	</h1>

	<Pills options={groups} bind:active />

	<p class="showing">
		{#if current}
			Showing {shown.length} of {data.work.length}: {current.label.toLowerCase()}
			<button type="button" onclick={() => (active = null)}>Show all</button>
		{:else}
			Showing all {data.work.length} case studies
		{/if}
	</p>

	<div class="cards">
		{#each shown as item, i (item.id)}
			<div
				class="cell"
				animate:flip={{ duration: still ? 0 : 450 }}
				in:fade={{ duration: still ? 0 : 250, delay: still ? 0 : 120 }}
			>
				<WorkCard {item} eager={i < 2} />
			</div>
		{/each}
	</div>
</section>

<Contact title="Want something like this built?" />

<style>
	.cell {
		min-width: 0;
		display: grid;
	}
	.showing {
		margin: 56px 0 0;
		font-size: 16px;
	}
	.showing button {
		margin-left: 10px;
		background: none;
		border: 0;
		padding: 0;
		font: inherit;
		font-size: 14px;
		color: var(--z-mid);
		text-decoration: underline;
		text-underline-offset: 3px;
		cursor: pointer;
	}
	.cards {
		margin-top: 24px;
	}
</style>
