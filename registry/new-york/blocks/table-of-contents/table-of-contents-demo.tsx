"use client"

import * as React from "react"

import {
  TableOfContents,
  TableOfContentsMobile,
} from "@/registry/new-york/blocks/table-of-contents/table-of-contents"
import {
  useScrollSpy,
  type TableOfContentsItem,
} from "@/hooks/use-table-of-contents"

const demoItems: TableOfContentsItem[] = [
  { id: "quick-start", title: "Quick Start", depth: 2 },
  { id: "usage", title: "Usage", depth: 2 },
  { id: "mount-the-handler", title: "Mount the handler", depth: 3 },
  { id: "usage-tips", title: "Usage tips", depth: 3 },
  { id: "protecting-resources", title: "Protecting Resources", depth: 2 },
  { id: "protecting-routes", title: "Protecting Routes", depth: 3 },
  {
    id: "protecting-multiple-routes",
    title: "Protecting Multiple Routes (Layout)",
    depth: 3,
  },
  {
    id: "protecting-server-functions",
    title: "Protecting Server Functions",
    depth: 3,
  },
]

const demoIds = demoItems.map((item) => item.id)

const demoSections = [
  {
    id: "quick-start",
    title: "Quick Start",
    body: "Get up and running in minutes. Install the package, configure your environment, and add the handler to your application entry point.",
  },
  {
    id: "usage",
    title: "Usage",
    body: "Learn how to integrate the handler into your stack. The API is designed to stay out of your way while giving you full control over auth flows.",
  },
  {
    id: "mount-the-handler",
    title: "Mount the handler",
    body: "Place the handler at the root of your app so every route and server action can access the session. This section walks through the exact mount points for Next.js, Remix, and plain Node.",
  },
  {
    id: "usage-tips",
    title: "Usage tips",
    body: "Prefer lazy session reads on static pages, cache session lookups per request, and keep redirect URLs explicit so users land where they expect after sign-in.",
  },
  {
    id: "protecting-resources",
    title: "Protecting Resources",
    body: "Once the handler is mounted, you can guard pages, layouts, and server functions with a consistent API. Pick the pattern that matches your routing model.",
  },
  {
    id: "protecting-routes",
    title: "Protecting Routes",
    body: "Wrap individual routes with a guard that checks the session before rendering. Redirect unauthenticated users to your sign-in page.",
  },
  {
    id: "protecting-multiple-routes",
    title: "Protecting Multiple Routes (Layout)",
    body: "Apply protection at the layout level when an entire section of your app requires authentication. Child routes inherit the guard automatically.",
  },
  {
    id: "protecting-server-functions",
    title: "Protecting Server Functions",
    body: "Validate the session inside server actions and route handlers before performing mutations or returning sensitive data.",
  },
]

export function TableOfContentsDemo() {
  const activeId = useScrollSpy(demoIds, { rootMargin: "96px 0px -80% 0px" })

  return (
    <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
      <TableOfContentsMobile
        items={demoItems}
        activeId={activeId}
        title="Quick Start Guide"
        className="-mx-4 -mt-4 mb-2 sm:-mx-6 sm:-mt-6 lg:hidden"
      />

      <aside className="hidden lg:sticky lg:top-8 lg:block lg:self-start">
        <TableOfContents items={demoItems} activeId={activeId} />
      </aside>

      <div className="flex flex-col gap-20 pr-2">
        {demoSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-28 lg:scroll-mt-24"
          >
            <h2 className="mb-3 text-xl font-semibold tracking-tight">
              {section.title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  )
}

export function TableOfContentsStaticPreview() {
  return (
    <div className="mx-auto w-full max-w-[220px] bg-background p-1">
      <TableOfContents items={demoItems} activeId="mount-the-handler" />
    </div>
  )
}
