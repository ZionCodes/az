<script>
	import { reveal } from '#lib/actions/reveal.js';
	import { playOnView } from '#lib/actions/playOnView.js';

	let { studies = [], showViewAll = false, headingTag = 'h2' } = $props();

	// Card titles must be exactly one level below whatever the section heading
	// is, or the heading order skips a level (h1 -> h3 on the standalone
	// /case-studies page, which uses h1 here vs h2 on the homepage section).
	let cardHeadingTag = $derived(headingTag === 'h1' ? 'h2' : 'h3');

	// one accent color per card, cycled through the list
	const caseAccents = [
		{ num: 'text-blue-600', arrow: 'group-hover:text-blue-600' },
		{ num: 'text-violet-600', arrow: 'group-hover:text-violet-600' },
		{ num: 'text-orange-600', arrow: 'group-hover:text-orange-600' },
		{ num: 'text-emerald-600', arrow: 'group-hover:text-emerald-600' },
		{ num: 'text-rose-600', arrow: 'group-hover:text-rose-600' }
	];
</script>

<section class="cv-auto py-16 md:py-32">
	<div class="mx-auto max-w-5xl px-6">
		<div class="mx-auto max-w-xl space-y-4 text-center opacity-0" use:reveal>
			<p
				class="flex items-center justify-center gap-2 text-xs tracking-[0.2em] text-muted-foreground uppercase"
			>
				<span class="inline-block h-px w-8 bg-foreground/30"></span>
				Case Studies
				<span class="inline-block h-px w-8 bg-foreground/30"></span>
			</p>
			<svelte:element this={headingTag} class="font-heading text-3xl font-semibold lg:text-4xl">
				What Changed After Each System Went Live
			</svelte:element>
			<p class="text-muted-foreground">The problem, what I built and the result.</p>
		</div>

		<div class="mt-12 grid gap-6 md:grid-cols-2">
			{#if studies.length === 0}
				<p class="col-span-full py-8 text-center text-muted-foreground">
					No case studies published yet, check back soon.
				</p>
			{:else}
				{#each studies as study, i (study.id)}
					{@const accent = caseAccents[i % caseAccents.length]}
					<a
						href="/case-studies/{study.slug}"
						use:reveal={{ delay: i * 100 }}
						use:playOnView={{ class: 'cs-play', enterDelay: 500 + i * 80 }}
						class="cs-card group flex flex-col gap-6 rounded-xl border bg-card p-8 text-card-foreground opacity-0 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
					>
						<div class="space-y-1.5">
							{#if study.stat}
								<span class="cs-stat block font-heading text-4xl font-semibold {accent.num}">
									{study.stat}
								</span>
							{/if}
							{#if study.label}
								<span class="block text-sm text-muted-foreground">{study.label}</span>
							{/if}
						</div>
						<div class="space-y-2">
							<svelte:element
								this={cardHeadingTag}
								class="font-heading text-xl font-semibold"
								style:view-transition-name="post-title-{study.slug}"
							>
								{study.title}
							</svelte:element>
							<p class="text-sm text-muted-foreground">
								{study.introduction}
							</p>
						</div>
						<span
							class="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
						>
							Read case study
							<svg
								xmlns="http://www.w3.org/2000/svg"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="size-3.5 duration-150 ease-out group-hover:translate-x-1 {accent.arrow}"
							>
								<path d="M5 12h14M12 5l7 7-7 7" />
							</svg>
						</span>
					</a>
				{/each}
			{/if}
		</div>

		{#if showViewAll}
			<div class="mt-10 flex justify-center">
				<a
					href="/case-studies"
					class="inline-flex items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
				>
					View all case studies
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="size-3.5"
					>
						<path d="M5 12h14M12 5l7 7-7 7" />
					</svg>
				</a>
			</div>
		{/if}
	</div>
</section>

<style>
	@keyframes cs-stat-pop {
		0% {
			transform: scale(1);
		}
		50% {
			transform: scale(1.15);
		}
		100% {
			transform: scale(1);
		}
	}
	.cs-card:global(.cs-play) .cs-stat {
		animation: cs-stat-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
	}

	@media (prefers-reduced-motion: reduce) {
		.cs-stat {
			animation: none !important;
		}
	}
</style>
