<script>
	import { onMount } from 'svelte';

	const lines = [
		{ stage: 'trigger', text: 'approved script received' },
		{ stage: 'voice', text: 'Japanese audio and slides uploaded' },
		{ stage: 'translate', text: 'script drafted in 3 more languages' },
		{ stage: 'align', text: 'subtitle alignment above the 80% gate', ok: true },
		{ stage: 'captions', text: 'lines wrapped at 18 / 42 characters' },
		{ stage: 'audio', text: '1.06x speed, 0.35s pauses, -16 LUFS' },
		{ stage: 'render', text: 'Flask + FFmpeg render, 4 languages', ok: true },
		{ stage: 'schedule', text: 'queued for the daily 7:15 PM post' }
	];

	let shown = $state(lines.length);
	let running = $state(false);

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		shown = 0;
		running = true;
		let timer;

		const step = () => {
			if (shown < lines.length) {
				shown += 1;
				timer = setTimeout(step, 650);
			} else {
				timer = setTimeout(() => {
					shown = 0;
					step();
				}, 4000);
			}
		};

		timer = setTimeout(step, 500);
		return () => clearTimeout(timer);
	});
</script>

<figure class="log">
	<div class="bar">
		<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
		<span>video-pipeline / run</span>
		<span class="status" class:on={running}>{running ? 'running' : 'idle'}</span>
	</div>
	<ol>
		{#each lines as line, i (line.stage)}
			<li class:hidden-line={i >= shown}>
				<span class="n">{String(i + 1).padStart(2, '0')}</span>
				<span class="stage">{line.stage}</span>
				<span class="text">{line.text}</span>
				{#if line.ok}<span class="ok">ok</span>{/if}
			</li>
		{/each}
		<li class="cursor" aria-hidden="true">
			<span class="n">&gt;</span><span class="blink"></span>
		</li>
	</ol>
	<figcaption>
		Illustration of one run, built from the real settings in
		<a href="/case-studies/multilingual-video-podcast-pipeline">the multilingual video case study</a
		>.
	</figcaption>
</figure>

<style>
	.log {
		margin: 0;
		border-radius: 14px;
		background: var(--z-term);
		color: var(--z-term-fg);
		font-family: var(--z-mono);
		font-size: 0.78rem;
		line-height: 1.5;
		overflow: hidden;
		min-width: 0;
	}
	.bar {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.7rem 1rem;
		border-bottom: 1px solid var(--z-term-line);
		color: var(--z-term-dim);
	}
	.dots {
		display: flex;
		gap: 5px;
	}
	.dots i {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--z-term-line);
	}
	.status {
		margin-left: auto;
		display: inline-flex;
		align-items: center;
		gap: 6px;
	}
	.status::before {
		content: '';
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--z-term-dim);
	}
	.status.on::before {
		background: var(--z-accent);
		box-shadow: 0 0 0 3px color-mix(in oklab, var(--z-accent) 30%, transparent);
	}
	ol {
		list-style: none;
		margin: 0;
		padding: 0.9rem 1rem 1rem;
		display: grid;
		gap: 0.3rem;
	}
	li {
		display: grid;
		grid-template-columns: 1.6rem 5.2rem 1fr auto;
		gap: 0.5rem;
		align-items: baseline;
		transition:
			opacity 0.35s ease,
			transform 0.35s ease;
	}
	li.hidden-line {
		opacity: 0;
		transform: translateY(4px);
	}
	.n {
		color: var(--z-term-dim);
	}
	.stage {
		color: var(--z-accent);
	}
	.text {
		min-width: 0;
	}
	.ok {
		color: oklch(0.8 0.15 150);
	}
	.blink {
		display: inline-block;
		width: 0.55rem;
		height: 0.95rem;
		background: var(--z-term-fg);
		animation: blink 1s steps(1) infinite;
	}
	figcaption {
		padding: 0.75rem 1rem;
		border-top: 1px solid var(--z-term-line);
		color: var(--z-term-dim);
		font-size: 0.7rem;
	}
	figcaption a {
		color: var(--z-term-fg);
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	@keyframes blink {
		50% {
			opacity: 0;
		}
	}
	@media (max-width: 480px) {
		li {
			grid-template-columns: 1.4rem minmax(0, 1fr) auto;
			row-gap: 0;
		}
		.n,
		.stage,
		.ok {
			grid-row: 1;
		}
		.stage {
			grid-column: 2;
		}
		.ok {
			grid-column: 3;
		}
		.text {
			grid-column: 2 / -1;
			grid-row: 2;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.blink {
			animation: none;
		}
	}
</style>
