// A section in the normal document flow — no more per-slide positioning/overflow
// state; the page just scrolls. `id` is what useActiveSection/scrollIntoView target.
export default function Slide({ id, className = '', children }) {
  return (
    <section id={id} className={`slide ${className}`.trim()}>
      <div className="wrap">{children}</div>
    </section>
  )
}
