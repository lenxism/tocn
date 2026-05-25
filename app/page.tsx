import { OpenInV0Button } from "@/components/open-in-v0-button"
import {
  TableOfContentsDemo,
  TableOfContentsStaticPreview,
} from "@/registry/new-york/blocks/table-of-contents/table-of-contents-demo"

export default function Home() {
  return (
    <div className="mx-auto flex min-h-svh max-w-5xl flex-col gap-6 px-4 py-6 sm:gap-8 sm:py-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">toc-cn</h1>
        <p className="text-sm leading-6 text-muted-foreground sm:text-base">
          A shadcn registry for documentation-style table of contents. Install
          with{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs [overflow-wrap:anywhere] sm:text-sm">
            npx shadcn add https://tocn.vercel.app/r/table-of-contents.json
          </code>
        </p>
      </header>

      <main className="flex flex-1 flex-col gap-4 rounded-lg border p-3 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-sm leading-5 text-muted-foreground sm:pl-3">
            Table of Contents — scroll spy with animated tree indicator and mobile
            popover
          </h2>
          <OpenInV0Button name="table-of-contents" className="w-fit shrink-0" />
        </div>
        <div className="flex flex-col gap-6">
          <div className="dark rounded-md border bg-zinc-950 p-4 text-foreground sm:p-8">
            <p className="mb-6 text-xs text-muted-foreground">
              Static preview — active: Mount the handler
            </p>
            <TableOfContentsStaticPreview />
          </div>
          <div className="dark min-h-[640px] rounded-md border bg-zinc-950 p-4 text-foreground sm:p-6">
            <p className="mb-4 text-xs text-muted-foreground">
              Interactive — scroll to update the indicator. On mobile widths, a
              sticky bar shows scroll progress and expands into the full TOC.
            </p>
            <TableOfContentsDemo />
          </div>
        </div>
      </main>
    </div>
  )
}
