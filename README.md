# The Internship Journal

A standalone luxury editorial-style digital magazine documenting an internship journey through photographs, people, technical work, and reflections.

## Requirements

- Node.js 20.9+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Customize the content

Start with `src/app/page.tsx`:
- Replace the introduction and internship details with your final wording.
- Replace sample Unsplash image URLs in `src/app/globals.css` with your own photographs.
- Add individual chapter pages under `src/app/` as the journal grows.
- Keep technical claims limited to tasks you personally performed or clearly label them as exposure/learning.

## Deploy

1. Push the project to a new GitHub repository.
2. Import that repository into Vercel.
3. Deploy using the default Next.js settings.
4. Add the magazine URL to your existing portfolio as an external link.

## Portfolio link example

```html
<a href="https://your-magazine-domain.vercel.app" target="_blank" rel="noreferrer">
  Explore my internship journal
</a>
```

The sample images are visual placeholders, not photographs from the internship. Replace them before publishing.
