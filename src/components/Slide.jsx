export default function Slide({ id, index, activeIndex, setInnerRef, className = '', children }) {
  const state = index === activeIndex ? 'state-active' : index < activeIndex ? 'state-above' : 'state-below'

  return (
    <section id={id} className={`slide ${state} ${className}`.trim()} aria-hidden={index !== activeIndex}>
      <div className="slide-inner" ref={(el) => setInnerRef(index, el)}>
        <div className="wrap">{children}</div>
      </div>
    </section>
  )
}
