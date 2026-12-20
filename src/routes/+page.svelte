<script>
	import { slide } from 'svelte/transition';
	import headshot from '#lib/assets/images/zg-avatar.webp';
	import { playOnView } from '#lib/actions/playOnView.js';
	import ToolLogo from '#lib/components/ToolLogo.svelte';
	import SystemLog from '#lib/components/SystemLog.svelte';
	import WorkCard from '#lib/components/WorkCard.svelte';
	import PostList from '#lib/components/PostList.svelte';
	import Contact from '#lib/components/Contact.svelte';
	import { Signature } from '#lib/components/spell/signature/index.js';
	import { testimonials } from '#lib/data/testimonials.js';
	import profilePhoto from '#lib/assets/images/automationzion-profile.webp';

	let { data } = $props();

	const draw = { class: 'on', threshold: 0.6, replayOnHover: false };
	const quote = testimonials[0];
	const tools = [
		['salesforce', 'Salesforce'],
		['hubspot', 'HubSpot'],
		['n8n', 'n8n'],
		['make', 'Make'],
		['clay', 'Clay'],
		['claude', 'Claude'],
		['python', 'Python'],
		['zapier', 'Zapier']
	];

	const capabilities = [
		{
			name: 'CRM setup and admin',
			tools: 'Salesforce, HubSpot',
			logos: ['salesforce', 'hubspot'],
			text: 'Salesforce or HubSpot set up for the people who use it every day, with routing, validation and permissions that keep up as the team grows.'
		},
		{
			name: 'Workflow automation',
			tools: 'n8n, Make, Zapier',
			logos: ['n8n', 'make', 'zapier'],
			text: 'Custom integrations built on APIs and webhooks, with two-way sync, retries and error alerts, so a change in one tool shows up everywhere else.'
		},
		{
			name: 'AI systems',
			tools: 'Claude, OpenAI, Python',
			logos: ['claude', 'openai', 'python'],
			text: 'AI built into how your business runs: automations and systems that get work done, pulling context, acting across your tools and looping in a person when it matters.'
		},
		{
			name: 'Outbound engineering',
			tools: 'Clay, Apollo, Instantly, Smartlead',
			logos: ['clay', 'apollo', 'instantly', 'smartlead'],
			text: "Signal-based outbound that reaches accounts when they're ready to buy and gets every reply to the right rep."
		},
		{
			name: 'Reporting and data quality',
			tools: 'SQL, Python, Looker Studio',
			logos: ['sql', 'python', 'looker'],
			text: 'Dashboards leadership can trust, built on clean, deduplicated data with checks that flag problems before they reach a report.'
		}
	];

	let open = $state(-1);

	const title = 'Zion Gonet | Automation Engineer & GTM Engineer';
	const description =
		'Automation Engineer and GTM Engineer. I build the CRM, workflows, outbound engine and AI systems your team runs on. Open to full-time roles and client work.';
	const imageAlt =
		'Automation & GTM Engineer, building the CRM, workflows and AI systems your team runs on. Zion Gonet.';

	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				'@id': 'https://www.automationzion.com/#website',
				name: 'AutomationZion',
				alternateName: 'Zion Gonet',
				url: 'https://www.automationzion.com/'
			},
			{
				'@type': 'Person',
				'@id': 'https://www.automationzion.com/#person',
				name: 'Zion Gonet',
				jobTitle: 'Automation Engineer and GTM Engineer',
				description,
				url: 'https://www.automationzion.com/',
				image: `https://www.automationzion.com${profilePhoto}`,
				sameAs: [
					'https://www.linkedin.com/in/zion-gonet/',
					'https://github.com/ZionCodes/',
					'https://x.com/AutomationZion'
				],
				knowsAbout: [
					'Workflow automation',
					'GTM engineering',
					'CRM architecture',
					'Salesforce',
					'HubSpot',
					'AI agents',
					'Outbound engineering',
					'Revenue operations'
				]
			}
		]
	});
	const jsonLdScriptTag = '<scr' + 'ipt type="application/ld+json">' + jsonLd + '</scr' + 'ipt>';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="https://www.automationzion.com/" />
	<meta property="og:title" content={title} />
	<meta property="og:site_name" content="AutomationZion" />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="en_US" />
	<meta property="og:url" content="https://www.automationzion.com/" />
	<meta property="og:image" content="https://www.automationzion.com/og/og-home.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={imageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content="https://www.automationzion.com/og/og-home.png" />
	<meta name="twitter:image:alt" content={imageAlt} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static JSON.stringify output, not user input -->
	{@html jsonLdScriptTag}
</svelte:head>
<section class="hero col">
	<p class="hi">I'm Zion Gonet</p>
	<h1>
		Automation & GTM Engineer,
		<span class="chip" aria-hidden="true">
			<ToolLogo name="n8n" class="size-5" />
			<ToolLogo name="salesforce" class="size-6" />
		</span>
		<span class="soft"
			>building the CRM, workflows and AI systems
			<span class="chip pulse" aria-hidden="true"><i></i><i></i><i></i></span> your team runs on.</span
		>
	</h1>
	<p class="lead">
		Give me a process your team keeps doing by hand and I'll turn it into a system that runs on its
		own. I scope it, build it and keep it running after launch.
	</p>

	<p class="label">Building with</p>
	<ul class="logos">
		{#each tools as [id, name] (id)}
			<li data-name={name}><ToolLogo name={id} class="size-6" /></li>
		{/each}
	</ul>
</section>

<section id="work" class="work">
	<h2 class="sr">Selected work</h2>
	<div class="rail">
		{#each data.work as item, i (item.id)}
			<WorkCard {item} index={i} eager={i === 0} />
		{/each}
		<a href="/case-studies" class="card more-card">
			<div class="frame center"><span>See all case studies →</span></div>
		</a>
	</div>
</section>

<section class="col block">
	<p class="label flat">One run of a system I built</p>
	<SystemLog />
</section>

<section class="col block">
	<h2>What I build.</h2>
	<p class="sub">One engineer for the systems behind process and revenue.</p>
	<ul class="acc">
		{#each capabilities as c, i (c.name)}
			<li>
				<button
					type="button"
					aria-expanded={open === i}
					onclick={() => (open = open === i ? -1 : i)}
				>
					<span class="ico"><ToolLogo name={c.logos[0]} class="size-4" /></span>
					<span class="nm">{c.name}</span>
					<span class="dim">· {c.tools}</span>
					<span class="plus" class:x={open === i} aria-hidden="true">+</span>
				</button>
				{#if open === i}
					<div class="body" transition:slide={{ duration: 220 }}>
						<p>{c.text}</p>
						<span class="mini">
							{#each c.logos as l (l)}<ToolLogo name={l} class="size-4" />{/each}
						</span>
					</div>
				{/if}
			</li>
		{/each}
	</ul>
</section>

{#if quote}
	<section class="col block">
		<h2>From a client.</h2>
		<p class="sub">{quote.name}, {quote.company}</p>
		<blockquote>
			<p>
				“Zion built an intuitive system where I simply approve the script and upload my audio and
				slides—<span class="ink">everything else runs automatically.</span>”
			</p>
			<details>
				<summary>Read the full note</summary>
				<p>{quote.quote}</p>
			</details>
			<a href="/case-studies/multilingual-video-podcast-pipeline" class="arrow-link"
				>See the system ↗</a
			>
		</blockquote>
	</section>
{/if}

{#if data.writing.length}
	<section id="writing" class="col block">
		<div class="row-head">
			<div>
				<h2>How I think.</h2>
				<p class="sub">On GTM systems, automation and the tools behind them.</p>
			</div>
			<a href="/blog" class="see">See all posts →</a>
		</div>
		<PostList posts={data.writing} />
	</section>
{/if}

<section id="about" class="col block">
	<div class="about-head">
		<h2>A little about me.</h2>
		<div class="tiles" aria-hidden="true">
			<img src={headshot} alt="" width="48" height="48" loading="lazy" />
		</div>
	</div>
	<p class="about-sub">
		How I got here, and why I'd rather
		<span class="scribble"
			>build the fix<svg viewBox="0 0 120 12" preserveAspectRatio="none" use:playOnView={draw}
				><path d="M2 8.5C22 4 46 3.5 70 5.2s34 2.6 48 .8" pathLength="1" /></svg
			></span
		>
		than work around it.
	</p>
	<div class="about-body">
		<p>
			I build the systems businesses run on, for a living and, quite often, for fun. An Automation
			Engineer and GTM Engineer by profession, with a bias to action and a habit of asking what the
			data actually means for the business.
		</p>
		<p>
			Most of my work is taking systems from a blank page to running in production. I like working
			out what a system should do as much as I like building it.
		</p>
		<p>
			What I care about most is <mark class="hl" use:playOnView={draw}
				>giving a small team the reach and execution speed of a much larger one.</mark
			> Outside work I'm outdoors when I can be and reading when I can't.
		</p>
	</div>
	<div class="about-foot">
		<a href="/about" class="arrow-link">A little more about me ↗</a>
		<span class="sig">
			<Signature
				color="var(--z-ink)"
				duration={1.8}
				inView
				once={false}
				class="h-auto max-w-full"
			/>
		</span>
	</div>
</section>

<Contact />

<style>
	.work {
		margin-top: 100px;
	}
	.sr {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}
	.more-card {
		width: 260px !important;
	}
	.frame.center {
		padding: 0;
		color: var(--z-mid);
		transition: color 0.2s;
	}
	.more-card:hover .frame.center {
		color: var(--z-ink);
	}

	.pulse {
		gap: 3px;
		padding: 0 9px;
		background: var(--z-soft);
		box-shadow: none;
	}
	.pulse i {
		width: 4px;
		height: 12px;
		border-radius: 2px;
		background: var(--z-bg);
		animation: eq 1.1s ease-in-out infinite;
	}
	.pulse i:nth-child(2) {
		animation-delay: 0.15s;
	}
	.pulse i:nth-child(3) {
		animation-delay: 0.3s;
	}
	@keyframes eq {
		50% {
			transform: scaleY(0.45);
		}
	}

	.acc {
		list-style: none;
		margin: 28px 0 0;
		padding: 0;
		border-top: 1px solid var(--z-line);
	}
	.acc li {
		border-bottom: 1px solid var(--z-line);
	}
	.acc button {
		width: 100%;
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 14px 0;
		background: none;
		border: 0;
		color: var(--z-ink);
		font: inherit;
		font-size: 15px;
		text-align: left;
		cursor: pointer;
	}
	.ico {
		width: 20px;
		display: grid;
		place-items: center;
		filter: grayscale(1);
		opacity: 0.7;
	}
	.acc button:hover .ico,
	.acc button[aria-expanded='true'] .ico {
		filter: none;
		opacity: 1;
	}
	.nm {
		white-space: nowrap;
	}
	.dim {
		color: var(--z-mid);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		min-width: 0;
	}
	.plus {
		margin-left: auto;
		font-size: 20px;
		font-weight: 300;
		color: var(--z-mid);
		transition: transform 0.25s;
	}
	.plus.x {
		transform: rotate(45deg);
	}
	.body {
		padding: 0 0 16px 30px;
		color: var(--z-mid);
	}
	.body p {
		margin: 0;
		max-width: 52ch;
	}
	.mini {
		display: flex;
		gap: 8px;
		margin-top: 10px;
	}

	blockquote {
		margin: 24px 0 0;
		color: var(--z-mid);
	}
	blockquote > p {
		margin: 0;
		font-size: 18px;
		line-height: 1.5;
		letter-spacing: -0.01em;
	}
	.ink {
		color: var(--z-ink);
	}
	details {
		margin-top: 14px;
		font-size: 14px;
	}
	summary {
		cursor: pointer;
		color: var(--z-ink);
		width: max-content;
	}
	details p {
		margin: 10px 0 0;
	}

	.about-head {
		display: flex;
		align-items: center;
		gap: 16px;
		flex-wrap: wrap;
	}
	.about-head h2 {
		margin: 0;
	}
	.tiles {
		display: flex;
	}
	.tiles img {
		width: 44px;
		height: 44px;
		border-radius: 12px;
		object-fit: cover;
		filter: grayscale(1);
		box-shadow: 0 0 0 3px var(--z-bg);
		transition:
			filter 0.3s,
			transform 0.3s;
	}
	.tiles img {
		transform: rotate(-6deg);
	}
	.tiles:hover img {
		filter: none;
		transform: rotate(0);
	}
	.about-sub {
		margin: 10px 0 0;
		color: var(--z-mid);
	}
	.scribble {
		position: relative;
		color: var(--z-ink);
		white-space: nowrap;
	}
	.scribble svg {
		position: absolute;
		left: -2px;
		right: -2px;
		bottom: -7px;
		width: calc(100% + 4px);
		height: 9px;
		overflow: visible;
	}
	.scribble path {
		fill: none;
		stroke: var(--z-ink);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-dasharray: 1;
		stroke-dashoffset: 1;
		vector-effect: non-scaling-stroke;
		transition: stroke-dashoffset 0.9s ease-out 0.2s;
	}
	.scribble svg:global(.on) path {
		stroke-dashoffset: 0;
	}
	.about-body {
		margin-top: 28px;
		color: var(--z-mid);
		font-size: 17px;
		line-height: 28px;
	}
	.about-body p {
		margin: 0 0 18px;
	}
	.about-foot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
	}
	.about-foot .arrow-link {
		margin-top: 0;
	}
	.sig {
		width: 140px;
		display: block;
		color: var(--z-ink);
	}

	@media (max-width: 480px) {
		.dim {
			display: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.scribble path {
			stroke-dashoffset: 0;
			transition: none;
		}
		.pulse i {
			animation: none;
		}
	}
</style>
