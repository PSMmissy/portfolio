import { images } from '../assets/images/index.js'

export default function ShotsGrid({ shots }) {
  return (
    <div className="shots-grid">
      {shots.map((s) => (
        <div className="shot reveal" key={s.key}>
          <div className="bez">
            <i /><i /><i />
          </div>
          <img src={images[s.key]} alt={s.caption} />
          <div className="cap">{s.caption}</div>
        </div>
      ))}
    </div>
  )
}
