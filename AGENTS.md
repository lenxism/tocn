# AI Agent Guide — toc-cn shadcn Registry

This document captures what we studied about **shadcn/ui registries** and how this project (`toc-cn`) is set up. Read this before adding, editing, or publishing registry components.

---

## Mental model

**shadcn/ui is not a traditional npm component library.** Components are copied as source code into the consumer's project via the CLI. A **registry** is the distribution format for that source code.

| Concept | Meaning |
|---|---|
| Registry | A catalog of installable items (components, hooks, pages, blocks) served as JSON |
| Registry item | One installable unit (e.g. `copy-button`) with files, deps, and metadata |
| `registry.json` | Root catalog listing all items in this project |
| `public/r/*.json` | Built output consumed by `shadcn add` |
| Consumer project | Any React/Next.js app with its own `components.json` |

**Do not** try to merge custom components into the core `shadcn-ui/ui` repo. The ecosystem pattern is: build your own registry and share it publicly or via namespace.

---

## Why registries exist

Developers often build components shadcn doesn't ship (custom forms, marketing blocks, domain-specific UI). Registries let you:

1. Reuse components across your own projects with one CLI command
2. Share components for free with the community
3. Install with the same UX as official shadcn: `npx shadcn add …`

---

## This project's setup

- **Template:** [shadcn-ui/registry-template](https://github.com/shadcn-ui/registry-template) (Tailwind v4, Next.js 15)
- **Registry name:** `toc-cn`
- **Style:** `new-york`
- **Package manager:** pnpm

### Key paths

```
toc-cn/
├── registry.json                          # Catalog — every item must be listed here
├── registry/new-york/blocks/<name>/       # Source files for registry items
├── registry/new-york/ui/                  # UI primitives bundled with template (preview only)
├── components/ui/                         # shadcn base components (button, etc.)
├── components.json                        # shadcn project config (aliases, style, tailwind)
├── public/r/                              # Generated JSON — DO NOT hand-edit; run registry:build
├── app/page.tsx                           # Live preview of all registry items
└── lib/utils.ts                           # cn() utility
```

### Current registry items

| Name | Path | Notes |
|---|---|---|
| `copy-button` | `registry/new-york/blocks/copy-button/` | **Reference implementation** — uses `@/components/ui/*` imports |
| `hello-world` | `registry/new-york/blocks/hello-world/` | Minimal example |
| `example-form` | `registry/new-york/blocks/example-form/` | Form + Zod validation |
| `complex-component` | `registry/new-york/blocks/complex-component/` | Multi-file: page, hooks, lib |
| `example-with-css` | `registry/new-york/blocks/example-with-css/` | Component + CSS file |

When adding new components, **follow the `copy-button` pattern** for imports.

---

## End-to-end workflow

### 1. Create component source

Add files under `registry/new-york/blocks/<component-name>/`:

```
registry/new-york/blocks/my-component/
├── my-component.tsx       # required
├── use-my-component.ts    # optional hook
└── my-component.css       # optional styles
```

### 2. Write code for the consumer's project

Registry source must be written **exactly as it should appear after install** in someone else's app.

**Rules:**

- Use `@/` import aliases, never relative imports like `../../`
- Import shadcn primitives from paths that exist in consumer projects:
  - ✅ `@/components/ui/button`
  - ✅ `@/lib/utils`
  - ❌ `@/registry/new-york/ui/button` (template preview path — breaks on install)
  - ❌ relative paths
- If the component depends on other registry items you own, list them in `registryDependencies` with a full URL to the item JSON
- List npm packages in `dependencies` (e.g. `"zod"`, `"lucide-react"`)

### 3. Register in `registry.json`

Add an item entry:

```json
{
  "name": "my-component",
  "type": "registry:component",
  "title": "My Component",
  "description": "Clear description for humans and LLMs.",
  "registryDependencies": ["button", "input"],
  "dependencies": ["zod"],
  "files": [
    {
      "path": "registry/new-york/blocks/my-component/my-component.tsx",
      "type": "registry:component"
    }
  ]
}
```

#### Field reference

| Field | Purpose |
|---|---|
| `name` | CLI install name (kebab-case) |
| `type` | Usually `registry:component`; also `registry:page`, `registry:hook`, `registry:lib`, `registry:base`, `registry:font` |
| `registryDependencies` | Other shadcn/registry items needed (`button`, `dialog`, or URL to your item JSON) |
| `dependencies` | npm packages; optional version: `"zod@^3.20.0"` |
| `files[].path` | Source file path relative to project root |
| `files[].type` | Where/how the file installs (`registry:component`, `registry:hook`, etc.) |
| `files[].target` | Optional exact install path (e.g. `"app/dashboard/page.tsx"`) |

### 4. Add shadcn base deps if needed

If your component uses primitives not yet in `components/ui/`:

```bash
pnpm exec shadcn add button input dialog --overwrite -y
```

### 5. Build registry JSON

```bash
pnpm registry:build
```

Outputs to `public/r/<name>.json` and `public/r/registry.json`. **Never edit `public/r/` manually.**

### 6. Preview locally

```bash
pnpm dev
```

- Preview app: `http://localhost:3000`
- Registry JSON: `http://localhost:3000/r/<name>.json`

Add a preview section in `app/page.tsx` for new components.

### 7. Test install in a consumer project

In a separate Next.js app with shadcn initialized:

```bash
npx shadcn add http://localhost:3000/r/my-component.json
```

Verify files land in the right place and imports resolve.

---

## CLI reference

```bash
# Dev & build
pnpm dev
pnpm registry:build          # shadcn build
pnpm build                   # prebuild runs registry:build, then next build

# Add shadcn primitives to this project
pnpm exec shadcn add button --overwrite -y

# Install from this registry (consumer side)
npx shadcn add http://localhost:3000/r/copy-button.json
npx shadcn add https://toc-cn.vercel.app/r/copy-button.json

# After namespace setup (post-directory listing)
npx shadcn add @toc-cn/copy-button

# Inspect registry
npx shadcn list https://your-url/r/registry.json
npx shadcn view copy-button
```

---

## Publishing & discovery

### Deploy (free)

1. Push to GitHub
2. Deploy on Vercel (or Netlify)
3. Set `NEXT_PUBLIC_BASE_URL` to production URL (for "Open in v0" button)
4. `prebuild` in `package.json` already runs `shadcn build`

### Discovery options (all free)

| Channel | How |
|---|---|
| Direct URL | Share `https://your-domain.com/r/<component>.json` |
| Namespace | Users add registry URL template to their `components.json` |
| Official directory | PR to [shadcn registry index](https://ui.shadcn.com/docs/registry/registry-index) → `npx shadcn add @toc-cn/<component>` |
| Community lists | [registry.directory](https://registry.directory/), [awesome-shadcn-ui](https://github.com/birobirobiro/awesome-shadcn-ui) |

### Directory submission requirements

- Open source, publicly accessible
- Valid registry schema
- Flat JSON at root: `/registry.json` + `/component-name.json`
- `files` array must NOT include inline `content` in the source catalog (content is added by `shadcn build`)

---

## Architecture diagram

```
Author (this repo)                         Consumer project
─────────────────                         ────────────────

registry/new-york/blocks/foo/foo.tsx
         │
         ▼
   registry.json  ──►  pnpm registry:build  ──►  public/r/foo.json
                                                         │
                                              hosted at https://…/r/foo.json
                                                         │
                                                         ▼
                                              npx shadcn add https://…/r/foo.json
                                                         │
                                                         ▼
                                              components/foo.tsx  (in consumer repo)
                                              + auto-installs registryDependencies
```

---

## Common mistakes (avoid these)

1. **Using `@/registry/new-york/ui/*` in new components** — works in template preview for old examples, breaks on consumer install. Use `@/components/ui/*`.
2. **Forgetting `registry.json` entry** — source file exists but CLI can't find it.
3. **Skipping `pnpm registry:build`** — stale or missing `public/r/*.json`.
4. **Hand-editing `public/r/`** — always regenerate via build.
5. **Missing `registryDependencies`** — consumer gets broken imports for button, dialog, etc.
6. **Relative imports** — break when installed into different folder structures.
7. **Publishing to npm instead of registry JSON** — not the shadcn distribution model.

---

## Registry vs core shadcn

| Goal | Approach |
|---|---|
| Share a custom component for free | Own registry (this project) |
| Get `@namespace/component` discoverability | Submit to [registry index](https://ui.shadcn.com/docs/registry/registry-index) |
| Contribute to official shadcn primitives | Separate process — core repo is curated, not open submission |
| One-off share | Single JSON on GitHub raw URL |

---

## Official documentation

- [Registry introduction](https://ui.shadcn.com/docs/registry)
- [Getting started](https://ui.shadcn.com/docs/registry/getting-started)
- [registry.json schema](https://ui.shadcn.com/docs/registry/registry-json)
- [registry-item schema](https://ui.shadcn.com/docs/registry/registry-item-json)
- [Namespaces](https://ui.shadcn.com/docs/registry/namespace)
- [Registry directory](https://ui.shadcn.com/docs/directory)
- [Registry template](https://github.com/shadcn-ui/registry-template)

---

## Agent checklist for new components

- [ ] Source in `registry/new-york/blocks/<name>/`
- [ ] Imports use `@/components/ui/*` and `@/lib/*`
- [ ] Entry added to `registry.json` with name, type, description, files, deps
- [ ] Required shadcn primitives added via `pnpm exec shadcn add …`
- [ ] `pnpm registry:build` succeeds
- [ ] Preview added to `app/page.tsx`
- [ ] `pnpm build` passes
- [ ] Install tested with `npx shadcn add http://localhost:3000/r/<name>.json`

---

## Environment

```bash
# .env.local
NEXT_PUBLIC_BASE_URL=http://localhost:3000   # use production URL when deployed
```
