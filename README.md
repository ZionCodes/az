# automationzion.com

Portfolio site for Zion Gonet, Automation Engineer and GTM Engineer.

Built with SvelteKit, Svelte 5 and Tailwind CSS 4. Blog posts and case studies come from PocketBase. Deployed on Vercel.

## Run locally

```sh
npm install
cp .env.example .env   # fill in the PocketBase values
npm run dev
```

## Scripts

- `npm run dev` starts the dev server
- `npm run build` builds for production
- `npm run preview` serves the production build
- `npm run lint` checks formatting and lint rules
- `npm run format` formats the code

## Content

Posts live in the PocketBase `posts` collection.

- `category` is `blog` or `case study`. A post with no category is a draft: it opens at its link but is not listed, not in the sitemap and not indexed.
- `slug` sets the post's address. Leave it empty and the address is built from the title and record id. Old id addresses redirect to the slug.
- `old_slugs` keeps a renamed post's previous slugs (comma or new line separated) so those addresses redirect to the current one. When you change `slug`, add the old value here first.
- `featured` shows a case study on the homepage.
