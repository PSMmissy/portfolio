// Purely decorative blueprint-style registration marks framing the content column —
// echoes the faint background grid (see index.css body::before) at the column edges.
export default function GridMarks() {
  return (
    <div className="grid-marks" aria-hidden="true">
      <span className="mark mark-tl" />
      <span className="mark mark-tr" />
      <span className="mark mark-bl" />
      <span className="mark mark-br" />
    </div>
  )
}
