<script>
	let { posts = [] } = $props();
</script>

<section class="mx-auto max-w-5xl px-6 py-16 md:py-24">
	<div class="mx-auto max-w-xl space-y-4 text-center">
		<p
			class="flex items-center justify-center gap-2 text-xs tracking-[0.2em] text-muted-foreground uppercase"
		>
			<span class="inline-block h-px w-8 bg-foreground/30"></span>
			Blog
			<span class="inline-block h-px w-8 bg-foreground/30"></span>
		</p>
		<h1 class="font-heading text-3xl font-semibold text-foreground lg:text-4xl">
			Automation and GTM Breakdowns
		</h1>
		<p class="text-muted-foreground">
			Tool comparisons and how-tos on CRM, outbound, automation and AI, written from builds I've
			shipped.
		</p>
	</div>

	<div class="mt-12 grid gap-4 lg:grid-cols-2">
		{#if posts.length === 0}
			<p class="col-span-full py-12 text-center text-muted-foreground">
				No posts yet, check back soon.
			</p>
		{:else}
			{#each posts as post, i (post.id)}
				<a
					href="/blog/{post.slug}"
					class="group flex flex-col gap-4 rounded-xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:shadow-md sm:flex-row sm:items-center"
				>
					{#if post.thumbnailUrl}
						<img
							src={post.thumbnailUrl}
							alt={post.title}
							loading={i < 2 ? 'eager' : 'lazy'}
							fetchpriority={i === 0 ? 'high' : 'auto'}
							width="192"
							height="144"
							class="aspect-video w-full flex-shrink-0 rounded-lg object-cover transition-transform duration-500 group-hover:scale-105 sm:aspect-auto sm:h-36 sm:w-48"
							style:view-transition-name="post-thumb-{post.slug}"
						/>
					{:else}
						<div
							class="flex aspect-video w-full flex-shrink-0 items-center justify-center rounded-lg bg-muted sm:aspect-auto sm:h-36 sm:w-48"
						>
							<span class="font-heading text-2xl font-medium text-muted-foreground">AZ</span>
						</div>
					{/if}
					<div class="flex min-w-0 flex-col gap-2">
						<h2
							class="font-heading text-base leading-snug font-semibold text-foreground"
							style:view-transition-name="post-title-{post.slug}"
						>
							{post.title}
						</h2>
						<p class="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
							{post.introduction}
						</p>
						<ul class="flex gap-x-3 text-xs text-muted-foreground">
							{#if post.created}
								<li>
									{new Date(post.created).toLocaleDateString('en-US', {
										month: 'short',
										day: 'numeric',
										year: 'numeric'
									})}
								</li>
							{/if}
							<li>{post.readingTime} min read</li>
						</ul>
					</div>
				</a>
			{/each}
		{/if}
	</div>
</section>
