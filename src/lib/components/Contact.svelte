<script>
	import { socials } from '#lib/components/socials.js';

	let { title = 'Got a process that should run itself?' } = $props();
	const email = 'ziongonet@gmail.com';
	const linkedin = socials.find((s) => s.label === 'LinkedIn');

	// the handwritten note writes itself in the first time it comes into view
	function write(node) {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		node.classList.add('armed');
		const io = new IntersectionObserver(
			([e]) => {
				if (!e.isIntersecting) return;
				node.classList.add('on');
				io.disconnect();
			},
			{ threshold: 0.6 }
		);
		// watch the section, not the note: the clipped note reads as invisible
		io.observe(node.closest('section') ?? node);
		return { destroy: () => io.disconnect() };
	}
</script>

<section id="contact" class="col last block">
	<h2>{title}</h2>
	<p class="sub">
		Open to full-time roles and client work. <a href="mailto:{email}" class="u">{email}</a>
	</p>
	<div class="pills">
		<a href="mailto:{email}" class="pill"
			><span class="tile" style:--t="var(--z-green)" aria-hidden="true"
				><svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.4"
					stroke-linejoin="round"
					stroke-linecap="round"
					><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg
				></span
			>Send an email</a
		>
		<a
			href="https://www.linkedin.com/in/zion-gonet/"
			target="_blank"
			rel="noopener noreferrer"
			class="pill"
			><span class="tile" style:--t={linkedin.color} aria-hidden="true"
				><svg viewBox="0 0 24 24"><path fill="currentColor" d={linkedin.glyph} /></svg></span
			>Connect on LinkedIn ↗</a
		>
	</div>
	<p class="hand" use:write>
		<svg viewBox="0 0 40 24" fill="none" stroke="currentColor" stroke-width="1.4"
			><path d="M38 18C26 22 10 20 4 4M4 4l-1 7M4 4l6 3" /></svg
		>
		tell me what keeps breaking
	</p>
</section>
