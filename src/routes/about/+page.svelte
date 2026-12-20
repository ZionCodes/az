<script>
	import portrait from '#lib/assets/images/automationzion-profile.webp';
	import ToolLogo from '#lib/components/ToolLogo.svelte';
	import Contact from '#lib/components/Contact.svelte';
	import { Signature } from '#lib/components/spell/signature/index.js';
	import { socials } from '#lib/components/socials.js';
	import { playOnView } from '#lib/actions/playOnView.js';

	const draw = { class: 'on', threshold: 0.6, replayOnHover: false };

	const traits = [
		{
			k: 'GTM intuition',
			v: 'I see the GTM motion as one connected system: funnel stages, revenue processes and the business logic behind the data. I can take an ambiguous sales or marketing problem and turn it into a scoped project with a clear number to move.'
		},
		{
			k: 'Systems builder',
			v: 'Python, JavaScript and SQL, APIs and JSON, integrations across HubSpot, Salesforce, Clay, n8n, Make and Zapier, plus the data modelling and reporting on top. I build workflows that repeat and scale, and I own them after launch.'
		},
		{
			k: 'AI fluency',
			v: "I use AI and low-code tools every day to ship practical solutions quickly. I'm curious about agentic workflows and how large companies actually operate, and I bring that back to small teams."
		},
		{
			k: 'Excellent communicator',
			v: 'I translate technical architecture into business value, explain the tradeoffs in plain terms and work comfortably across sales, marketing and ops.'
		},
		{
			k: "A builder's instinct",
			v: "I'd rather build the fix than work around a limitation. I ship a v1 fast, learn new tools quickly and stay accountable through rollout, adoption and results. No job is too small: a new AI agent or a broken CRM sync, both done well."
		}
	];

	const facts = [
		{ k: 'Role', v: 'Automation Engineer and GTM Engineer' },
		{ k: 'Experience', v: '3+ years, 20+ systems shipped' },
		{ k: 'Worked', v: 'Inside agencies and directly with clients' },
		{ k: 'Timezone', v: 'WAT (UTC+1), overlaps Europe and US East' },
		{ k: 'Status', v: 'Open to full-time roles and client work', live: true }
	];

	const stack = [
		{ area: 'CRM', tools: ['salesforce', 'hubspot'], names: 'Salesforce, HubSpot' },
		{ area: 'Data and enrichment', tools: ['clay', 'apollo'], names: 'Clay, Apollo' },
		{ area: 'Automation', tools: ['n8n', 'make', 'zapier'], names: 'n8n, Make, Zapier' },
		{ area: 'Code', tools: ['python', 'sql'], names: 'Python, SQL' },
		{ area: 'Reporting', tools: ['looker', 'bigquery'], names: 'Looker Studio, BigQuery' },
		{ area: 'AI', tools: ['claude'], names: 'Claude' },
		{ area: 'Outbound', tools: ['instantly', 'smartlead'], names: 'Instantly, Smartlead' }
	];

	const title = 'About Zion Gonet | Automation Engineer & GTM Engineer';
	const description =
		"I'm Zion Gonet, an Automation Engineer and GTM Engineer. I've worked inside agencies and directly with clients, owning projects from scoping to the build itself.";
	const imageAlt =
		'I build the systems your work runs on. Zion Gonet, Automation Engineer and GTM Engineer.';

	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'ProfilePage',
		url: 'https://www.automationzion.com/about',
		mainEntity: {
			'@type': 'Person',
			'@id': 'https://www.automationzion.com/#person',
			name: 'Zion Gonet',
			jobTitle: 'Automation Engineer and GTM Engineer',
			description,
			image: `https://www.automationzion.com${portrait}`,
			sameAs: [
				'https://www.linkedin.com/in/zion-gonet/',
				'https://github.com/ZionCodes/',
				'https://x.com/AutomationZion'
			]
		}
	});
	const jsonLdScriptTag = '<scr' + 'ipt type="application/ld+json">' + jsonLd + '</scr' + 'ipt>';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="https://www.automationzion.com/about" />
	<meta property="og:title" content={title} />
	<meta property="og:site_name" content="AutomationZion" />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="profile" />
	<meta property="profile:first_name" content="Zion" />
	<meta property="profile:last_name" content="Gonet" />
	<meta property="og:locale" content="en_US" />
	<meta property="og:url" content="https://www.automationzion.com/about" />
	<meta property="og:image" content="https://www.automationzion.com/og/og-about.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={imageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content="https://www.automationzion.com/og/og-about.png" />
	<meta name="twitter:image:alt" content={imageAlt} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static JSON.stringify output, not user input -->
	{@html jsonLdScriptTag}
</svelte:head>
<section class="hero col">
	<p class="hi">About</p>
	<h1>I build the systems <span class="soft">your work runs on.</span></h1>

	<div class="photo">
		<img src={portrait} alt="Zion Gonet" width="420" height="560" fetchpriority="high" />
	</div>

	<div class="story">
		<p>
			I'm Zion, an Automation Engineer and GTM Engineer. I take the copy-paste work and status
			chasing that eats hours of a team's week and make it run on its own, the same way every time.
			What's left is a system where <mark class="hl" use:playOnView={draw}
				>nothing slips through the cracks</mark
			> and the numbers match no matter who pulls the report.
		</p>
		<p>
			I've worked inside agencies and directly with clients, so I'm used to owning a project from
			the first scoping call through to the build.
		</p>
		<p>Outside work I'm outdoors when I can be and reading when I can't.</p>
	</div>

	<div class="sig">
		<Signature color="var(--z-ink)" duration={1.8} inView once={false} class="h-auto max-w-full" />
	</div>
</section>

<section class="col block">
	<h2>How I work.</h2>
	<dl class="rows traits">
		{#each traits as t (t.k)}
			<div>
				<dt>{t.k}</dt>
				<dd>{t.v}</dd>
			</div>
		{/each}
	</dl>
</section>

<section class="col block">
	<h2>At a glance.</h2>
	<dl class="rows">
		{#each facts as f (f.k)}
			<div>
				<dt>{f.k}</dt>
				<dd>
					{#if f.live}<span class="live"></span>{/if}{f.v}
				</dd>
			</div>
		{/each}
	</dl>
</section>

<section class="col block">
	<h2>Toolbox.</h2>
	<p class="sub">The tools I build in most. If it has an API, I can work with it.</p>
	<dl class="rows">
		{#each stack as g (g.area)}
			<div>
				<dt>{g.area}</dt>
				<dd>
					<span class="tl"
						>{#each g.tools as t (t)}<ToolLogo name={t} class="size-4" />{/each}</span
					>
					{g.names}
				</dd>
			</div>
		{/each}
	</dl>
</section>

<section class="col block">
	<h2>Elsewhere.</h2>
	<div class="pills">
		{#each socials as s (s.label)}
			<a href={s.href} target="_blank" rel="noopener noreferrer" class="pill"
				><span class="tile" class:mono={!s.color} style:--t={s.color} aria-hidden="true"
					><svg viewBox="0 0 24 24"><path fill="currentColor" d={s.glyph ?? s.d} /></svg></span
				>{s.label} ↗</a
			>
		{/each}
	</div>
</section>

<Contact />

<style>
	.photo {
		margin-top: 48px;
		border-radius: 40px;
		background: var(--z-card);
		padding: 40px 40px 0;
		overflow: hidden;
		max-width: 456px;
	}
	.photo img {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 4.4;
		object-fit: cover;
		border-radius: 16px 16px 0 0;
	}
	.story {
		margin-top: 40px;
		color: var(--z-mid);
		max-width: 520px;
	}
	.story p {
		margin: 0 0 16px;
		line-height: 24px;
	}
	.sig {
		width: 160px;
		margin: 12px 0 0 min(360px, calc(100% - 160px));
	}
	.rows {
		margin: 24px 0 0;
		border-top: 1px solid var(--z-line);
	}
	.rows div {
		display: grid;
		grid-template-columns: 170px minmax(0, 1fr);
		gap: 16px;
		padding-block: 14px;
		border-bottom: 1px solid var(--z-line);
	}
	dt {
		color: var(--z-mid);
	}
	dd {
		margin: 0;
		display: flex;
		align-items: center;
		gap: 10px;
		flex-wrap: wrap;
	}
	.traits dt {
		color: var(--z-ink);
		font-weight: 500;
	}
	.traits dd {
		display: block;
		color: var(--z-mid);
	}
	.tl {
		display: inline-flex;
		gap: 6px;
	}
	@media (max-width: 560px) {
		.photo {
			padding: 20px 20px 0;
			border-radius: 28px;
		}
		.rows div {
			grid-template-columns: minmax(0, 1fr);
			gap: 2px;
		}
	}
</style>
