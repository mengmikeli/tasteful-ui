function CraftNotes({ notes }: { notes: string[] }) {
  return (
    <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-muted-foreground">
      {notes.map((note) => (
        <li key={note}>
          <InlineCodeText text={note} />
        </li>
      ))}
    </ul>
  )
}

function InlineCodeText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g)
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={`${part}-${index}`}
          className="rounded-md bg-muted px-1 py-0.5 font-mono text-[0.85em] text-foreground"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    return <span key={`${part}-${index}`}>{part}</span>
  })
}

export { CraftNotes }
