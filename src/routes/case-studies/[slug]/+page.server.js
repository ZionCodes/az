import { error, redirect } from '@sveltejs/kit';
import { listPostsByCategory, getPostBySlug } from '#lib/server/posts.js';

export async function load({ params, locals, setHeaders }) {
	setHeaders({
		'cache-control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400'
	});

	let post;
	try {
		post = await getPostBySlug(locals.pb, params.slug);
	} catch (err) {
		if (err.status === 404) {
			throw error(404, 'Case study not found');
		}
		console.error('Failed to load case study:', err);
		throw error(500, 'Something went wrong loading this case study');
	}

	// a blog post opened under /case-studies belongs under /blog
	if (post.category === 'blog') throw redirect(301, `/blog/${post.slug}`);
	// a post's address follows its custom slug or its title, so an old link
	// forwards to the current one instead of serving a duplicate page
	if (params.slug !== post.slug) throw redirect(301, `/case-studies/${post.slug}`);

	const more = await listPostsByCategory(locals.pb, 'case study', { limit: 4 }).catch(() => []);
	return { post, more: more.filter((p) => p.id !== post.id).slice(0, 3) };
}
