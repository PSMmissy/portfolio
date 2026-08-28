export default function CaseHeader({ eyebrow, title, context, period, headcount }) {
  return (
    <div className="case-head reveal">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p className="ctx">{context}</p>
      </div>
      <div className="meta-pills">
        <div className="meta-pill">
          작업기간 <b>{period}</b>
        </div>
        <div className="meta-pill">
          작업인원 <b>{headcount}</b>
        </div>
      </div>
    </div>
  )
}
