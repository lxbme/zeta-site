# zeta-site

Official website and landing page for **Zeta** — an offline-first bilingual Chinese/English IME for developers.

- Live site: https://zetatype.com
- Core project: https://github.com/lxbme/Zeta

## Stack

- **Astro 5** static site generation (`/` English, `/zh/` Simplified Chinese)
- **Tailwind CSS v4** with light and dark theme tokens
- **React Islands** for the interactive `stream_replace` typing workbench, 5-theme Wayland floating capsule preview, and copy-ready install tabs
- **Cloudflare Workers (Static Assets)** via `wrangler.jsonc`

## Local development

```bash
pnpm install
pnpm dev
```

Build and typecheck:

```bash
pnpm build
pnpm preview
```

## Cloudflare automatic deployment

Connect `lxbme/zeta-site` in Cloudflare Dashboard (Workers & Pages -> Create -> Import a repository):

- **Build command**: `pnpm build`
- **Deploy command**: `npx wrangler deploy` (or Static Assets output directory `dist`)
- **Custom domain**: `zetatype.com` (optional redirect `www.zetatype.com` -> `zetatype.com`)
