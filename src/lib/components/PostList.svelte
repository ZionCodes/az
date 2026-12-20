<script>
	let { posts } = $props();

	const fmt = (d) =>
		new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
</script>

<ul class="posts">
	{#each posts as post (post.id)}
		<li>
			<a href="/blog/{post.slug}">
				<h3 data-vt="title">{post.title}</h3>
				<p>{post.introduction}</p>
				<span class="meta">{fmt(post.created)} · {post.readingTime} min read</span>
			</a>
		</li>
	{/each}
</ul>
