// a post with its own slug set in the CMS uses it as its address; every
// other post keeps the title-plus-id address
export function slugify(post) {
	if (post.slug) return post.slug;

	const base = post.title
		.toLowerCase()
		.trim()
		.replace(/\s+/g, '-')
		.replace(/[^\w-]+/g, '');

	return `${base}-${post.id}`;
}

// PocketBase record ids are dash-free by default, so the id is always the
// final "-"-delimited segment of a slug built by slugify().
export function idFromSlug(slug) {
	return slug.split('-').pop();
}

export function estimateReadingTime(html = '') {
	const words = html
		.replace(/<[^>]*>/g, ' ')
		.trim()
		.split(/\s+/)
		.filter(Boolean).length;

	return Math.max(1, Math.round(words / 200));
}

function toSummary(post, pb, thumbSize = '400x300') {
	return {
		id: post.id,
		title: post.title,
		introduction: post.introduction,
		label: post.tags ?? post.category,
		stat: post.stat || null,
		created: post.created,
		slug: slugify(post),
		thumbnailUrl: post.thumbnail
			? pb.files.getURL(post, post.thumbnail, thumbSize ? { thumb: thumbSize } : {})
			: null,
		readingTime: estimateReadingTime(post.article)
	};
}

// List views only need enough of `article` to estimate reading time, not the full
// body. PocketBase's `:excerpt()` modifier has a real per-record server-side cost
// that scales with the bound, not just the payload size: at 60000 a 25-post list
// query took 45s+ to resolve, at 8000 it dropped to ~2.3s (matching an unbounded
// fetch's own baseline). 8000 characters is still well past the plain-text length
// of a normal post, so reading-time estimates stay accurate.
const LIST_VIEW_FIELDS =
	'id,collectionId,collectionName,title,slug,introduction,tags,category,stat,created,thumbnail,article:excerpt(8000)';

export async function listPostsByCategory(pb, category, { limit } = {}) {
	const filter = `category = "${category}"`;

	const records = limit
		? (
				await pb
					.collection('posts')
					.getList(1, limit, { filter, sort: '-created', fields: LIST_VIEW_FIELDS })
			).items
		: await pb
				.collection('posts')
				.getFullList({ filter, sort: '-created', fields: LIST_VIEW_FIELDS });

	return records.map((post) => toSummary(post, pb));
}

export async function getFeaturedCaseStudies(pb) {
	const records = await pb.collection('posts').getFullList({
		filter: `category = "case study" && featured = true`,
		sort: '-created',
		fields: LIST_VIEW_FIELDS
	});

	return records.map((post) => toSummary(post, pb));
}

const RECORD_ID = /^[a-z0-9]{15}$/;

// Links ending in a record id (every older address) are looked up by id; if
// that finds nothing, the whole address is tried as a current slug and then
// as a previous one. The loader then redirects to the post's current address.
async function findPost(pb, slug) {
	const id = idFromSlug(slug);
	if (RECORD_ID.test(id)) {
		const byId = await pb
			.collection('posts')
			.getOne(id)
			.catch((err) => {
				if (err.status === 404) return null;
				throw err;
			});
		if (byId) return byId;
	}
	const bySlug = await pb
		.collection('posts')
		.getFirstListItem(pb.filter('slug = {:slug}', { slug }))
		.catch((err) => {
			if (err.status === 404) return null;
			throw err;
		});
	if (bySlug) return bySlug;

	// a renamed post lists its previous slugs (one per line or comma
	// separated); `~` is a contains match, so confirm the exact entry
	const renamed = await pb
		.collection('posts')
		.getList(1, 5, { filter: pb.filter('old_slugs ~ {:slug}', { slug }) });
	const post = renamed.items.find((p) => p.old_slugs.split(/[\s,]+/).includes(slug));
	if (post) return post;

	const notFound = new Error('Post not found');
	notFound.status = 404;
	throw notFound;
}

const STOP = new Set(['and', 'or', 'the', 'vs', 'a', 'for', 'to', 'of', 'in']);
const words = (s = '') =>
	new Set(
		s
			.toLowerCase()
			.split(/[^a-z0-9]+/)
			.filter((w) => w.length > 1 && !STOP.has(w))
	);

// Up to three published posts that share the most tag and title words with
// this one; a blog post always gets one case study among them, so readers
// can reach the proof from any article.
export async function getRelatedPosts(pb, post) {
	const records = await pb.collection('posts').getFullList({
		filter: pb.filter('category != "" && id != {:id}', { id: post.id }),
		fields: 'id,title,slug,tags,category'
	});
	const mine = words(`${post.label} ${post.title}`);
	const score = (p) => [...words(`${p.tags} ${p.title}`)].filter((w) => mine.has(w)).length;
	const ranked = records
		.map((p) => ({ p, s: score(p) }))
		.sort((a, b) => b.s - a.s)
		.map(({ p }) => p);

	let picks = ranked.filter((p) => p.category === post.category).slice(0, 3);
	if (post.category === 'blog') {
		const study = ranked.find((p) => p.category === 'case study');
		if (study) picks = [...picks.slice(0, 2), study];
	}
	return picks.map((p) => ({
		title: p.title,
		label: p.category === 'case study' ? 'Case study' : 'Article',
		href: `/${p.category === 'case study' ? 'case-studies' : 'blog'}/${slugify(p)}`
	}));
}

export async function getPostBySlug(pb, slug) {
	const post = await findPost(pb, slug);

	return {
		// full-size cover: PocketBase's 800x450 thumb is larger than the original
		// and crops the 4:3 artwork to 16:9
		...toSummary(post, pb, null),
		article: post.article,
		category: post.category,
		// no category = a draft: reachable by its link, listed nowhere, kept out of search
		draft: !post.category
	};
}
