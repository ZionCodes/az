<script>
	import { tick } from 'svelte';

	let { quote, href = '/case-studies/multilingual-video-podcast-pipeline' } = $props();

	const LEAD =
		'Zion built an intuitive system where I simply approve the script and upload my audio and slides—';
	const INK = 'everything else runs automatically.';

	const at = $derived(quote.quote.indexOf(LEAD));
	const before = $derived(quote.quote.slice(0, at).trim());
	const after = $derived(quote.quote.slice(at + LEAD.length + INK.length));

	let open = $state(false);
	let busy = false;
	let box;
	let main;

	const ease = 'cubic-bezier(0.2, 0, 0, 1)';
	const fade = (from, to, opts) =>
		[...box.querySelectorAll('.extra')].map(
			(el) => el.animate([{ opacity: from }, { opacity: to }], opts).finished
		);

	async function toggle() {
		if (busy) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches || !box.animate) {
			open = !open;
			return;
		}
		busy = true;

		if (open) await Promise.all(fade(1, 0, { duration: 180, fill: 'forwards' }));

		const top0 = main.getBoundingClientRect().top;
		const h0 = box.offsetHeight;

		open = !open;
		await tick();

		const dy = top0 - main.getBoundingClientRect().top;
		const h1 = box.offsetHeight;
		const run = { duration: 560, easing: ease };
		box.animate([{ height: `${h0}px` }, { height: `${h1}px` }], run);
		main.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], run);
		if (open) fade(0, 1, { duration: 420, delay: 300, easing: ease, fill: 'backwards' });

		setTimeout(() => (busy = false), 620);
	}
</script>

<blockquote>
	<div class="quote" bind:this={box}>
		<span class="oq" aria-hidden="true">“</span>
		{#if open}<p class="extra">{before}</p>{/if}
		<p bind:this={main}>
			{LEAD}<span class="ink">{INK}</span>{#if open}<span class="extra">{after}</span>{/if}”
		</p>
	</div>
	<button type="button" class="more" aria-expanded={open} onclick={toggle}>
		{open ? 'Show less' : 'Read the full note'}
	</button>
	<a {href} class="arrow-link">See the system ↗</a>
</blockquote>

<style>
	blockquote {
		margin: 24px 0 0;
		color: var(--z-mid);
		overflow-anchor: none;
	}
	.quote {
		position: relative;
		display: grid;
		gap: 12px;
		font-size: 18px;
		line-height: 1.5;
		letter-spacing: -0.01em;
	}
	.oq {
		position: absolute;
		top: 0;
		left: 0;
		translate: -100% 0;
	}
	p {
		margin: 0;
	}
	.ink {
		color: var(--z-ink);
	}
	.more {
		display: block;
		margin-top: 14px;
		padding: 0;
		border: 0;
		background: none;
		font: inherit;
		font-size: 14px;
		color: var(--z-ink);
		cursor: pointer;
	}
	.more:hover {
		text-decoration: underline;
		text-underline-offset: 3px;
	}
</style>
