import { DocsSidebar } from "@/components/docs/docs-sidebar"

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-svh bg-background">
      <div className="mx-auto flex max-w-6xl flex-col px-4 py-8 sm:px-6 lg:flex-row lg:gap-10 lg:py-10">
        <DocsSidebar />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  )
}
