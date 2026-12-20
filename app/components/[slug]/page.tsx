import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ComponentWorkbench } from "@/components/docs/component-workbench"
import { MarkdownActions } from "@/components/docs/markdown-actions"
import { CopyCommand } from "@/components/showcase/copy-command"
import { Badge } from "@/components/ui/badge"
import {
  COMPONENTS,
  adjacentComponents,
  getComponent,
  getSurface,
  installCommand,
} from "@/lib/catalog"

export const dynamicParams = false

export function generateStaticParams() {
  return COMPONENTS.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const item = getComponent(slug)
  if (!item) return { title: "tasteful-ui" }
  return {
    title: `${item.name} · tasteful-ui`,
    description: item.takeaway,
  }
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const item = getComponent(slug)
  if (!item) notFound()

  const surface = getSurface(item.surface)
  const { previous, next } = adjacentComponents(item.slug)

  return (
    <article className="pb-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            <Link href="/components" className="hover:text-foreground">
              Components
            </Link>
            {" / "}
            {surface?.title}
            {" / "}
            {item.name}
          </p>
          <h1 className="mt-3 font-heading text-3xl tracking-tight sm:text-4xl">
            {item.name}
          </h1>
        </div>
        <MarkdownActions href={item.guide} />
      </div>

      <p className="mt-4 max-w-2xl text-muted-foreground">{item.takeaway}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <Badge key={tag} variant="outline">
            {tag}
          </Badge>
        ))}
      </div>

      <div className="mt-6 max-w-xl">
        <CopyCommand command={installCommand(item.slug)} />
      </div>

      <div className="mt-10">
        <ComponentWorkbench slug={item.slug} />
      </div>

      <section className="mt-12 border-t pt-10">
        <h2 className="font-heading text-xl tracking-tight">Craft Notes</h2>
        <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-muted-foreground">
          {item.craftNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <a
          href={item.guide}
          className="mt-4 inline-block text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Read the full markdown guide
        </a>
      </section>

      <nav className="mt-12 flex items-center justify-between gap-4 border-t pt-6 text-sm">
        {previous ? (
          <Link
            href={`/components/${previous.slug}`}
            className="text-muted-foreground hover:text-foreground"
          >
            ← {previous.name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/components/${next.slug}`}
            className="text-muted-foreground hover:text-foreground"
          >
            {next.name} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  )
}
