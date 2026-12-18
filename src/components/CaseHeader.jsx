export default function CaseHeader({ eyebrow, title, context, period, headcount, role }) {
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
        {headcount && (
          <div className="meta-pill">
            작업인원 <b>{headcount}</b>
          </div>
        )}
        {role && (
          <div className="meta-pill">
            역할 <b>{role}</b>
          </div>
        )}
      </div>
    </div>
  )
}
