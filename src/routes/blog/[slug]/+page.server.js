import { error, redirect } from '@sveltejs/kit';
import { getPostBySlug, getRelatedPosts, idFromSlug, slugify } from '#lib/server/posts.js';

// Old posts that were taken down, mapped to the closest current post
// (or to the blog index when nothing current covers the same ground), so
// existing links and search results land somewhere useful.
const RETIRED = {
	nhs2wy2bx0vle3c: 'jaqt9e61dcve8nn',
	'439gef2v79e0ykk': 'zzoc1b18isxspih',
	'55l107pobyrbc29': null,
	sl31vmsctxen8vn: null
};

export async function load({ params, locals, setHeaders }) {
	const id = idFromSlug(params.slug);

	if (id in RETIRED) {
		const targetId = RETIRED[id];
		if (!targetId) throw redirect(301, '/blog');
		const target = await locals.pb
			.collection('posts')
			.getOne(targetId, { fields: 'id,title,slug' })
			.catch(() => null);
		throw redirect(301, target ? `/blog/${slugify(target)}` : '/blog');
	}

	setHeaders({
		'cache-control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400'
	});

	let post;
	try {
		post = await getPostBySlug(locals.pb, params.slug);
	} catch (err) {
		if (err.status === 404) {
			throw error(404, 'Post not found');
		}
		console.error('Failed to load blog post:', err);
		throw error(500, 'Something went wrong loading this post');
	}

	// a case study opened under /blog belongs under /case-studies
	if (post.category === 'case study') throw redirect(301, `/case-studies/${post.slug}`);
	// a post's address follows its custom slug or its title, so an old link
	// forwards to the current one instead of serving a duplicate page
	if (params.slug !== post.slug) throw redirect(301, `/blog/${post.slug}`);

	// a failed lookup only drops the "Keep reading" block, never the page
	const related = await getRelatedPosts(locals.pb, post).catch(() => []);

	return { post, related };
}
