<script>
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} | Zion Gonet</title>
</svelte:head>

<section class="hero col">
	<p class="hi">{page.status}</p>
	<h1>
		{page.status === 404 ? "This page doesn't exist," : 'Something went wrong,'}
		<span class="soft">
			{page.status === 404 ? 'or it moved somewhere else.' : 'please try again in a moment.'}
		</span>
	</h1>
	<div class="pills">
		<a href="/" class="pill">Back to home</a>
		<a href="/case-studies" class="pill">See the work</a>
	</div>
</section>

<style>
	.pills {
		margin-top: 36px;
	}
	.pill {
		padding-left: 16px;
	}
</style>
