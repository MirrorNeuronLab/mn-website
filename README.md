# MirrorNeuron website

Source for [mirrorneuron.io](https://www.mirrorneuron.io), built with Next.js.

## Develop

Use Node.js 24 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Read [AGENTS.md](AGENTS.md) for messaging, design and content rules before changing pages.

## Content

| What | Where |
|---|---|
| Site name, URLs, install and quickstart commands, navigation | `src/lib/site.ts` |
| Blog posts | `src/content/blog/*.mdx`, with covers in `public/blog/` |
| Blueprint catalog | Loaded hourly from [mn-blueprints](https://github.com/MirrorNeuronLab/mn-blueprints) by `src/lib/blueprints.ts` |
| Saved catalog, used when GitHub is unreachable | `src/content/blueprints/blueprints.jsonl` |
| Installer scripts | `public/install.sh`, `public/install.ps1`, `public/uninstall.sh`, `public/uninstall.ps1` |

Post frontmatter needs `title`, `date`, `excerpt`, `author` and `tags`. Add `updated` when a published post changes in a way readers should know about. A tag becomes a filter on the blog page once two posts use it.

## Check

```bash
npm run lint
npm run build
```

With the site running, check every page, redirect, and link to our docs and repositories:

```bash
npm run check:links
```

Refresh the saved blueprint catalog after blueprints are added, removed or renamed:

```bash
npm run sync:blueprints
```
