import { listPostsByCategory } from '#lib/server/posts.js';

export async function load({ locals, setHeaders }) {
	setHeaders({ 'cache-control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=86400' });

	const [work, writing] = await Promise.all([
		listPostsByCategory(locals.pb, 'case study').catch((err) => {
			console.error('Failed to load case studies:', err);
			return [];
		}),
		listPostsByCategory(locals.pb, 'blog', { limit: 4 }).catch((err) => {
			console.error('Failed to load blog posts:', err);
			return [];
		})
	]);

	return { work, writing };
}
