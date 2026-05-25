# shadcn Registry Directory — Submission Checklist

Use this when opening a PR to [shadcn-ui/ui](https://github.com/shadcn-ui/ui) to list **toc-cn** in the official registry index.

## Prerequisites

- [ ] Repo is public and open source
- [ ] Deployed at `https://tocn.vercel.app`
- [ ] `/r/registry.json` and `/r/table-of-contents.json` are publicly accessible
- [ ] `NEXT_PUBLIC_BASE_URL=https://tocn.vercel.app` set on Vercel
- [ ] `pnpm registry:build` succeeds locally

## Directory entry

Add to `apps/v4/registry/directory.json` in [shadcn-ui/ui](https://github.com/shadcn-ui/ui):

```json
{
  "name": "@toc-cn",
  "homepage": "https://tocn.vercel.app",
  "url": "https://tocn.vercel.app/r/{name}.json",
  "description": "Documentation-style in-page table of contents with scroll spy, animated SVG tree indicator, and mobile sticky collapsible.",
  "logo": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 5h18M3 12h12M3 19h14\"/></svg>"
}
```

## PR steps

1. Fork [shadcn-ui/ui](https://github.com/shadcn-ui/ui)
2. Add the entry above to `apps/v4/registry/directory.json` (alphabetically by `name`)
3. Run `pnpm registry:build` in the shadcn-ui repo
4. Open PR with:
   - Registry URL: `https://tocn.vercel.app/r/registry.json`
   - Live demo: `https://tocn.vercel.app`
   - Install command: `npx shadcn add @toc-cn/table-of-contents`

## After merge

Users can install with:

```bash
npx shadcn add @toc-cn/table-of-contents
```

Or via direct URL:

```bash
npx shadcn add https://tocn.vercel.app/r/table-of-contents.json
```
