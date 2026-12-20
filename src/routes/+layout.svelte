<script>
	import './layout.css';
	import '#lib/components/site.css';
	import favicon from '#lib/assets/favicon.svg';
	import geist from '#lib/assets/fonts/geist-variable.woff2?url';
	import { ModeWatcher, setMode } from 'mode-watcher';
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
	let tag = $state({ show: false, x: 0, y: 0, text: '' });

	const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

	// theme switch: the new colours spread out in a circle from the button
	function switchTheme(event) {
		const root = document.documentElement;
		const next = root.classList.contains('dark') ? 'light' : 'dark';
		const apply = () => {
			setMode(next);
			root.classList.toggle('dark', next === 'dark');
		};
		if (!document.startViewTransition || calm()) return apply();

		const r = event.currentTarget.getBoundingClientRect();
		const x = r.left + r.width / 2;
		const y = r.top + r.height / 2;
		const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
		root.classList.add('theme-vt');
		const t = document.startViewTransition(apply);
		t.ready.then(() =>
			root.animate(
				{ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
				{
					duration: 560,
					easing: 'cubic-bezier(0.2, 0, 0, 1)',
					pseudoElement: '::view-transition-new(root)'
				}
			)
		);
		t.finished.finally(() => root.classList.remove('theme-vt'));
	}

	// keep the page from scrolling behind the open mobile menu
	$effect(() => {
		document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
	});

	onMount(() => {
		initAnalytics();

		// desktop: a small label follows the pointer over cards that have one
		let stopTag = () => {};
		if (matchMedia('(hover: hover) and (pointer: fine)').matches && !calm()) {
			const move = (e) => {
				const el = e.target.closest?.('[data-cursor]');
				tag = el
					? { show: true, x: e.clientX, y: e.clientY, text: el.dataset.cursor }
					: { ...tag, show: false };
			};
			const hide = () => (tag = { ...tag, show: false });
			addEventListener('pointermove', move, { passive: true });
			addEventListener('scroll', hide, { passive: true });
			stopTag = () => {
				removeEventListener('pointermove', move);
				removeEventListener('scroll', hide);
			};
		}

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
		return () => {
			clearInterval(id);
			stopTag();
		};
	});

	// smooth page changes where the browser supports view transitions.
	// The card that was clicked lends its title and cover to the article,
	// so they glide into place (and back again on the way out).
	const vtNames = { title: 'vt-title', cover: 'vt-cover' };
	const clearVt = () => {
		for (const el of document.querySelectorAll('[data-vt], [data-vt-page]')) {
			el.style.viewTransitionName = '';
		}
	};
	const visible = (el) => el.getClientRects().length > 0;
	const tagLink = (path) => {
		if (!path) return false;
		const link = [...document.querySelectorAll(`main a[href="${path}"]`)].find(
			(a) => visible(a) && a.querySelector('[data-vt]')
		);
		if (!link) return false;
		for (const el of link.querySelectorAll('[data-vt]')) {
			el.style.viewTransitionName = vtNames[el.dataset.vt];
		}
		return true;
	};
	const tagPage = () => {
		const els = document.querySelectorAll('main [data-vt-page]');
		for (const el of els) el.style.viewTransitionName = vtNames[el.dataset.vtPage];
		return els.length > 0;
	};

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (calm()) return;
		const from = navigation.from?.url.pathname;
		const to = navigation.to?.url.pathname;
		if (from === to) return;

		clearVt();
		const fromLink = tagLink(to);
		if (!fromLink) tagPage();

		return new Promise((resolve) => {
			const transition = document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
				clearVt();
				if (fromLink) tagPage();
				else tagLink(from);
			});
			transition.finished.finally(clearVt);
		});
	});

	// sections further down rise in the first time they scroll into view;
	// anything already on screen is left alone so nothing flashes
	let revealer;
	const setupReveal = () => {
		revealer?.disconnect();
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		revealer = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (!e.isIntersecting) continue;
					e.target.classList.add('rv-in');
					revealer.unobserve(e.target);
				}
			},
			{ rootMargin: '0px 0px -12% 0px' }
		);
		for (const el of document.querySelectorAll('main .block')) {
			if (el.getBoundingClientRect().top < innerHeight) continue;
			el.classList.add('rv');
			revealer.observe(el);
		}
	};

	// afterNavigate also fires once for the initial page load, not just
	// subsequent client-side navigations, so this alone covers every pageview.
	afterNavigate(({ to, shallow }) => {
		menuOpen = false;
		tag = { ...tag, show: false };
		setupReveal();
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
					<button type="button" class="mode-m" onclick={switchTheme} aria-label="Toggle dark mode">
						<svg viewBox="0 0 24 24" fill="currentColor"
							><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg
						>
					</button>
				</div>
			</div>
		</div>
	</aside>

	<button type="button" class="mode" onclick={switchTheme} aria-label="Toggle dark mode">
		<svg viewBox="0 0 24 24" fill="currentColor"
			><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg
		>
	</button>

	<main>
		{@render children()}
	</main>

	<div
		class="cursor-tag"
		class:show={tag.show}
		style:translate="{tag.x}px {tag.y}px"
		aria-hidden="true"
	>
		{tag.text}
	</div>
</div>
