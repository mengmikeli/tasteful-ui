function CompareGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="tasteful-compare" data-compare-grid="">
      {children}
    </div>
  )
}

function Panel({
  label,
  hint,
  toolbar,
  footnote,
  align = "start",
  children,
}: {
  label: "Stock" | "Tasteful"
  hint: string
  toolbar?: React.ReactNode
  footnote?: React.ReactNode
  align?: "start" | "center"
  children: React.ReactNode
}) {
  return (
    <section
      className="tasteful-compare-panel"
      data-compare-panel={label.toLowerCase()}
    >
      <header className="tasteful-compare-header" data-compare-header="">
        <p className="tasteful-compare-title" data-compare-title="">
          {label}
        </p>
        <p
          className="tasteful-compare-caption"
          data-compare-caption=""
          title={hint}
        >
          {hint}
        </p>
      </header>
      <div className="tasteful-compare-toolbar" data-compare-toolbar="">
        {toolbar}
      </div>
      <div
        className="tasteful-compare-stage"
        data-compare-stage=""
        data-align={align}
      >
        {children}
      </div>
      <div className="tasteful-compare-footnote" data-compare-footnote="">
        {footnote}
      </div>
    </section>
  )
}

function CompareNote({ children }: { children: React.ReactNode }) {
  return <p className="tasteful-compare-note">{children}</p>
}

export { CompareGrid, CompareNote, Panel }
