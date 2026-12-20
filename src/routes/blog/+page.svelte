<script>
	import { flip } from 'svelte/animate';
	import { fade } from 'svelte/transition';
	import { prefersReducedMotion } from 'svelte/motion';
	import Pills from '#lib/components/Pills.svelte';

	let { data } = $props();

	const still = $derived(prefersReducedMotion.current);

	const topics = [
		{ key: 'gtm', label: 'GTM engineering', color: '#4c9cf8' },
		{ key: 'systems', label: 'Systems and data', color: '#ec6fa0' },
		{ key: 'ai', label: 'AI and Claude Code', color: '#a37cf0' },
		{ key: 'tools', label: 'Tool comparisons', color: '#f0a21b' }
	];

	const topicOf = (p) => {
		const s = `${p.title} ${p.label ?? ''}`;
		if (/gtm engineer|revops|career|hiring|skills|need to code/i.test(s)) return 'gtm';
		if (/\bvs\.?\s|compared/i.test(p.title)) return 'tools';
		if (/claude|\bai\b/i.test(s)) return 'ai';
		return 'systems';
	};

	let active = $state(null);

	const grouped = $derived(
		topics
			.map((t) => ({ ...t, posts: data.posts.filter((p) => topicOf(p) === t.key) }))
			.filter((g) => g.posts.length && (!active || g.key === active))
	);
	const featured = $derived(data.posts.filter((p) => topicOf(p) !== 'tools').slice(0, 4));
	const current = $derived(topics.find((t) => t.key === active));

	const short = (d) =>
		new Date(d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
	const full = (d) =>
		new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

	const title = 'Automation & GTM Engineering Breakdowns | Zion Gonet';
	const description =
		"Breakdowns and walkthroughs on CRM architecture, outbound engineering, AI workflows and automation, written from systems I've built.";
	const imageAlt = 'How I think, on GTM systems and the tools behind them. Writing by Zion Gonet.';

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
			{ '@type': 'ListItem', position: 2, name: 'Blog' }
		]
	});
	const jsonLdScriptTag = '<scr' + 'ipt type="application/ld+json">' + jsonLd + '</scr' + 'ipt>';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="https://www.automationzion.com/blog" />
	<meta property="og:title" content={title} />
	<meta property="og:site_name" content="AutomationZion" />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="en_US" />
	<meta property="og:url" content="https://www.automationzion.com/blog" />
	<meta property="og:image" content="https://www.automationzion.com/og/og-blog.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={imageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content="https://www.automationzion.com/og/og-blog.png" />
	<meta name="twitter:image:alt" content={imageAlt} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static JSON.stringify output, not user input -->
	{@html jsonLdScriptTag}
</svelte:head>
<section class="hero col wide">
	<p class="hi kicker">
		<span class="kchip" aria-hidden="true"><i></i><i></i></span>Essays and guides
	</p>
	<h1 class="title">
		How I think,
		<span class="chip" aria-hidden="true">
			<svg viewBox="0 0 24 24" class="pen"
				><path d="M4 20h4L19 9l-4-4L4 16v4Z" fill="var(--z-ink)" /><path
					d="m14 6 4 4"
					stroke="var(--z-card)"
					stroke-width="1.6"
				/></svg
			>
		</span>
		<span class="soft">on GTM systems and the tools behind them.</span>
	</h1>

	<Pills options={topics} bind:active />
</section>

{#if !active}
	<section class="feat-wrap" aria-labelledby="featured">
		<h2 id="featured" class="sr-only">Featured posts</h2>
		<div class="feat">
			{#each featured as post (post.id)}
				<a href="/blog/{post.slug}" class="nf" data-cursor="Read post">
					<div class="ncard">
						<h3 data-vt="title">{post.title}</h3>
						<p>{post.introduction}</p>
						<span class="foot">
							<span>{short(post.created)}</span>
							<svg viewBox="0 0 24 24" aria-hidden="true"
								><path
									d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9L12 2.8Z"
								/></svg
							>
						</span>
					</div>
				</a>
			{/each}
		</div>
	</section>
{/if}

<section class="col wide lists">
	<p class="showing">
		{#if current}
			Showing {current.label.toLowerCase()}
			<button type="button" onclick={() => (active = null)}>Show every topic</button>
		{:else}
			Showing every topic
		{/if}
	</p>

	{#each grouped as g (g.key)}
		<div
			class="group"
			animate:flip={{ duration: still ? 0 : 450 }}
			in:fade={{ duration: still ? 0 : 250, delay: still ? 0 : 120 }}
		>
			<div class="ghead"><span>{g.label}</span><span>{g.posts.length}</span></div>
			<ul>
				{#each g.posts as post (post.id)}
					<li>
						<a href="/blog/{post.slug}">
							<span class="t" data-vt="title">{post.title}</span>
							<span class="d">{full(post.created)} <span aria-hidden="true">↗</span></span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	{/each}
</section>

<style>
	.pen {
		width: 20px;
		height: 20px;
	}
	.feat-wrap {
		margin-top: 48px;
	}
	.feat {
		display: flex;
		gap: 16px;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		padding: 0 40px 8px 0;
		scrollbar-width: none;
	}
	.feat::-webkit-scrollbar {
		display: none;
	}
	.nf {
		flex: none;
		width: 300px;
		height: 340px;
		border-radius: 40px;
		background: var(--z-card);
		display: grid;
		place-items: center;
		scroll-snap-align: start;
	}
	.ncard {
		width: 218px;
		height: 258px;
		border-radius: 16px;
		background: var(--z-panel);
		box-shadow:
			0 0 0 1px var(--z-line),
			0 10px 24px -12px rgb(0 0 0 / 0.12);
		padding: 22px 20px 18px;
		display: flex;
		flex-direction: column;
		transition: transform 0.4s cubic-bezier(0.2, 0.7, 0.2, 1);
	}
	.nf:hover .ncard {
		transform: translateY(-4px) rotate(-1deg);
	}
	.ncard h3 {
		font-size: 18px;
		font-weight: 500;
		line-height: 1.2;
		letter-spacing: -0.02em;
	}
	.ncard p {
		margin: 12px 0 0;
		font-size: 13px;
		line-height: 1.45;
		color: var(--z-mid);
		display: -webkit-box;
		-webkit-line-clamp: 4;
		line-clamp: 4;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	.foot {
		margin-top: auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 12px;
		color: var(--z-soft);
	}
	.foot svg {
		width: 15px;
		height: 15px;
		fill: var(--z-green);
	}

	.lists {
		margin-top: 64px;
	}
	.showing {
		margin: 0;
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
	.group {
		margin-top: 56px;
		max-width: 630px;
	}
	.ghead {
		display: flex;
		justify-content: space-between;
		font-size: 13px;
		color: var(--z-soft);
		padding-bottom: 12px;
		border-bottom: 1px solid var(--z-line);
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li a {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 24px;
		padding-block: 13px;
		border-bottom: 1px solid var(--z-line);
		font-size: 15px;
	}
	.t {
		min-width: 0;
		transition: color 0.2s;
	}
	li a:hover .t {
		color: var(--z-mid);
	}
	.d {
		flex: none;
		color: var(--z-mid);
		font-variant-numeric: tabular-nums;
	}
	@media (max-width: 900px) {
		.feat {
			margin-inline: -20px;
			padding-inline: 20px;
			scroll-padding-inline: 20px;
		}
		.nf {
			width: 260px;
			height: 300px;
			border-radius: 30px;
		}
		.ncard {
			width: 200px;
			height: 236px;
		}
	}
	@media (max-width: 380px) {
		.feat {
			margin-inline: -16px;
			padding-inline: 16px;
			scroll-padding-inline: 16px;
		}
	}
	@media (max-width: 480px) {
		li a {
			flex-direction: column;
			gap: 2px;
		}
		.d {
			font-size: 13px;
		}
	}
</style>
