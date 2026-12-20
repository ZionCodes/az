<script>
	import './layout.css';
	import '#lib/components/site.css';
	import favicon from '#lib/assets/favicon.svg';
	import geist from '#lib/assets/fonts/geist-variable.woff2?url';
	import { ModeWatcher, toggleMode } from 'mode-watcher';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { afterNavigate, onNavigate } from '$app/navigation';
	import { initAnalytics, trackPageview } from '#lib/analytics.js';
	import ZionMark from '#lib/components/ZionMark.svelte';
	import { socials } from '#lib/components/socials.js';

	let { children } = $props();

	const email = 'ziongonet@gmail.com';

	const nav = [
		{ label: 'Work', href: '/case-studies' },
		{ label: 'Writing', href: '/blog' },
		{ label: 'About', href: '/about' }
	];

	const isActive = (href) => page.url.pathname.startsWith(href);

	let time = $state('');
	let menuOpen = $state(false);

	// keep the page from scrolling behind the open mobile menu
	$effect(() => {
		document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
	});

	onMount(() => {
		initAnalytics();

		const tick = () => {
			time = new Date()
				.toLocaleTimeString('en-GB', {
					hour: 'numeric',
					minute: '2-digit',
					hour12: true,
					timeZone: 'Africa/Lagos'
				})
				.replace(' ', '');
		};
		tick();
		const id = setInterval(tick, 30000);
		return () => clearInterval(id);
	});

	// smooth page changes where the browser supports view transitions
	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	// afterNavigate also fires once for the initial page load, not just
	// subsequent client-side navigations, so this alone covers every pageview.
	afterNavigate(({ to, shallow }) => {
		menuOpen = false;
		if (shallow) return;
		if (to?.url) trackPageview(to.url);
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<link rel="preload" href={geist} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>
<ModeWatcher disableTransitions={false} defaultMode="light" />

<svelte:window onkeydown={(e) => e.key === 'Escape' && (menuOpen = false)} />

<div class="z">
	<aside class="side" class:open={menuOpen}>
		<a href="/" class="logo" aria-label="Zion Gonet, home">
			<ZionMark class="zmark" />
		</a>

		<button
			type="button"
			class="burger"
			aria-expanded={menuOpen}
			aria-controls="site-menu"
			onclick={() => (menuOpen = !menuOpen)}
		>
			<span class="sr-only">Menu</span>
			<span class="lines" aria-hidden="true"><i></i><i></i></span>
		</button>

		<div class="drawer" id="site-menu">
			<nav aria-label="Primary">
				{#each nav as item (item.href)}
					<a
						href={item.href}
						aria-current={isActive(item.href) ? 'page' : undefined}
						onclick={() => (menuOpen = false)}>{item.label}</a
					>
				{/each}
				<a href="/#contact" onclick={() => (menuOpen = false)}
					>Contact <span class="live" title="Open to work"></span></a
				>
			</nav>

			<div class="side-foot">
				<a href="mailto:{email}" class="note">
					<span>email me</span>
					<span class="addr">{email}</span>
				</a>
				<div class="icons">
					{#each socials as s (s.label)}
						<a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
							<svg viewBox="0 0 24 24" fill="currentColor"><path d={s.d} /></svg>
						</a>
					{/each}
				</div>
				<div class="foot-row">
					<p class="clock">
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
							><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg
						>
						{time || '--:--'} WAT
					</p>
					<button type="button" class="mode-m" onclick={toggleMode} aria-label="Toggle dark mode">
						<svg viewBox="0 0 24 24" fill="currentColor"
							><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg
						>
					</button>
				</div>
			</div>
		</div>
	</aside>

	<button type="button" class="mode" onclick={toggleMode} aria-label="Toggle dark mode">
		<svg viewBox="0 0 24 24" fill="currentColor"
			><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg
		>
	</button>

	<main>
		{@render children()}
	</main>
</div>
