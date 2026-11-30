<script>
	import { page } from '$app/state';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import PostDetail from '#lib/components/PostDetail.svelte';

	let { data } = $props();
	let post = $derived(data.post);
	let canonicalUrl = $derived(`https://www.automationzion.com${page.url.pathname}`);
	let ogImage = $derived(
		post.thumbnailUrl || 'https://www.automationzion.com/og/og-case-studies.png'
	);
	let jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@graph': [
				{
					'@type': 'Article',
					headline: post.title,
					description: post.introduction,
					image: ogImage,
					datePublished: new Date(post.created).toISOString(),
					author: {
						'@type': 'Person',
						'@id': 'https://www.automationzion.com/#person',
						name: 'Zion Gonet',
						url: 'https://www.automationzion.com/about'
					},
					publisher: { '@id': 'https://www.automationzion.com/#person' },
					mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl }
				},
				{
					'@type': 'BreadcrumbList',
					itemListElement: [
						{
							'@type': 'ListItem',
							position: 1,
							name: 'Home',
							item: 'https://www.automationzion.com/'
						},
						{
							'@type': 'ListItem',
							position: 2,
							name: 'Case Studies',
							item: 'https://www.automationzion.com/case-studies'
						},
						{ '@type': 'ListItem', position: 3, name: post.title }
					]
				}
			]
		})
	);
	let jsonLdScriptTag = $derived(
		'<scr' + 'ipt type="application/ld+json">' + jsonLd + '</scr' + 'ipt>'
	);
</script>

<svelte:head>
	<title>{post.title} | AutomationZion</title>
	<meta name="description" content={post.introduction} />
	<link rel="canonical" href={canonicalUrl} />
	{#if post.draft}<meta name="robots" content="noindex, nofollow" />{/if}
	<meta property="og:title" content={post.title} />
	<meta property="og:site_name" content="AutomationZion" />
	<meta property="og:description" content={post.introduction} />
	<meta property="og:type" content="article" />
	<meta property="article:published_time" content={new Date(post.created).toISOString()} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={ogImage} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={post.title} />
	<meta name="twitter:description" content={post.introduction} />
	<meta name="twitter:image" content={ogImage} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- server-built JSON.stringify output, not user input -->
	{@html jsonLdScriptTag}
</svelte:head>

<div class="flex min-h-screen flex-col">
	<Header />
	<main class="grow">
		<PostDetail
			{post}
			related={data.related}
			backHref="/case-studies"
			backLabel="Back to Case Studies"
		/>
	</main>
	<Footer />
</div>
