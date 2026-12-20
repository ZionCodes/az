// Case study covers, used ahead of the CMS thumbnail.
// Files are named by PocketBase record id.
const files = import.meta.glob('../assets/covers/*.webp', {
	eager: true,
	query: '?url',
	import: 'default'
});

const byId = Object.fromEntries(
	Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url])
);

export const coverFor = (post) => byId[post.id] ?? post.thumbnailUrl ?? null;
