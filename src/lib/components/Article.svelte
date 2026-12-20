<script>
	import avatar from '#lib/assets/images/zg-avatar.webp';
	import { coverFor } from './covers.js';

	let { post, backHref, backLabel } = $props();

	const cover = $derived(coverFor(post));
	const tags = $derived(
		(post.label ?? '')
			.split('·')
			.map((t) => t.trim())
			.filter(Boolean)
	);
	const date = $derived(
		new Date(post.created).toLocaleDateString('en-GB', {
			day: 'numeric',
			month: 'long',
			year: 'numeric'
		})
	);
</script>

<div class="progress" aria-hidden="true"></div>

<article class="col art">
	<a href={backHref} class="back">← {backLabel}</a>

	{#if tags.length}
		<p class="hi tags">{tags.join(' · ')}</p>
	{/if}
	<h1 class="title" data-vt-page="title">{post.title}</h1>
	{#if post.introduction}<p class="intro">{post.introduction}</p>{/if}

	<div class="byline">
		<img src={avatar} alt="Zion Gonet" width="32" height="32" />
		<span>Zion Gonet</span>
		<span class="soft">{date} · {post.readingTime} min read</span>
		{#if post.stat}<span class="stat">{post.stat}</span>{/if}
	</div>

	{#if cover}
		<div class="cover">
			<img src={cover} alt="" fetchpriority="high" data-vt-page="cover" />
		</div>
	{/if}

	<div class="prose">
		<!-- article HTML is only ever written by the site owner via an authenticated PocketBase session -->
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html post.article}
	</div>
</article>

<style>
	.art {
		max-width: 680px;
	}
	.back {
		display: inline-block;
		font-size: 13px;
		color: var(--z-mid);
		margin-bottom: 40px;
		transition: color 0.2s;
	}
	.back:hover {
		color: var(--z-ink);
	}
	.tags {
		font-size: 13px;
	}
	.intro {
		margin: 18px 0 0;
		font-size: 18px;
		line-height: 1.5;
		letter-spacing: -0.01em;
		color: var(--z-soft);
	}
	.byline {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px 10px;
		margin-top: 28px;
		padding-bottom: 28px;
		border-bottom: 1px solid var(--z-line);
		font-size: 14px;
	}
	.byline img {
		width: 28px;
		height: 28px;
		border-radius: 50%;
		object-fit: cover;
	}
	.stat {
		margin-left: auto;
		font-size: 13px;
		background: var(--z-card);
		border-radius: 999px;
		padding: 2px 10px;
	}
	.cover {
		margin-top: 40px;
		border-radius: 28px;
		background: var(--z-card);
		padding: 28px 28px 0;
		overflow: hidden;
	}
	.cover img {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		border-radius: 12px 12px 0 0;
	}

	.prose {
		min-width: 0;
		overflow-wrap: break-word;
		margin-top: 40px;
		color: var(--z-body);
		font-size: 16px;
		line-height: 1.75;
	}
	.prose :global(> :first-child) {
		margin-top: 0;
	}
	.prose :global(h2) {
		margin: 56px 0 12px;
		font-size: 22px;
		font-weight: 500;
		line-height: 1.25;
		letter-spacing: -0.02em;
		color: var(--z-ink);
	}
	.prose :global(h3) {
		margin: 36px 0 8px;
		font-size: 18px;
		font-weight: 500;
		letter-spacing: -0.015em;
		color: var(--z-ink);
	}
	.prose :global(p) {
		margin: 18px 0 0;
	}
	.prose :global(a) {
		color: var(--z-ink);
		text-decoration: underline;
		text-decoration-color: var(--z-soft);
		text-underline-offset: 3px;
	}
	.prose :global(strong) {
		color: var(--z-ink);
		font-weight: 500;
	}
	.prose :global(ul),
	.prose :global(ol) {
		margin: 18px 0 0;
		padding-left: 1.3rem;
	}
	.prose :global(ul) {
		list-style: disc;
	}
	.prose :global(ol) {
		list-style: decimal;
	}
	.prose :global(li) {
		margin-top: 6px;
	}
	.prose :global(li::marker) {
		color: var(--z-soft);
	}
	.prose :global(blockquote) {
		margin: 28px 0 0;
		padding-left: 18px;
		border-left: 2px solid var(--z-ink);
		color: var(--z-ink);
		font-size: 18px;
		line-height: 1.55;
	}
	.prose :global(code) {
		font-family: ui-monospace, 'SF Mono', Menlo, monospace;
		font-size: 0.86em;
		background: var(--z-card);
		border-radius: 5px;
		padding: 2px 5px;
	}
	.prose :global(pre) {
		margin: 24px 0 0;
		overflow-x: auto;
		background: var(--z-card);
		border-radius: 16px;
		padding: 18px;
		font-size: 13px;
	}
	.prose :global(pre code) {
		background: none;
		padding: 0;
	}
	.prose :global(img) {
		margin-top: 28px;
		border-radius: 16px;
		max-width: 100%;
		height: auto;
	}
	.prose :global(figure) {
		margin: 32px 0 0;
		background: var(--z-card);
		border-radius: 24px;
		padding: 20px;
	}
	.prose :global(figure img) {
		margin: 0;
		width: 100%;
		border-radius: 12px;
		background: #fff;
	}
	.prose :global(figcaption) {
		margin-top: 12px;
		font-size: 13px;
		color: var(--z-mid);
		text-align: center;
	}
	.prose :global(.table-scroll) {
		margin-top: 24px;
		overflow-x: auto;
		border: 1px solid var(--z-line);
		border-radius: 16px;
	}
	.prose :global(table) {
		width: 100%;
		border-collapse: collapse;
		font-size: 14px;
		line-height: 1.5;
	}
	.prose > :global(table) {
		display: block;
		overflow-x: auto;
		margin-top: 24px;
		border: 1px solid var(--z-line);
		border-radius: 16px;
	}
	.prose :global(th),
	.prose :global(td) {
		padding: 10px 14px;
		text-align: left;
		vertical-align: top;
	}
	.prose :global(th) {
		background: var(--z-card);
		font-weight: 500;
		color: var(--z-ink);
	}
	.prose :global(tr + tr td),
	.prose :global(tbody tr:first-child td) {
		border-top: 1px solid var(--z-line);
	}
	.prose :global(.img-pending-box) {
		display: grid;
		place-items: center;
		aspect-ratio: 16 / 9;
		margin-top: 28px;
		border-radius: 16px;
		background: var(--z-card);
		color: var(--z-mid);
		font-size: 14px;
	}

	@media (max-width: 900px) {
		.cover {
			padding: 16px 16px 0;
			border-radius: 22px;
		}
		.stat {
			margin-left: 0;
		}
	}
</style>
