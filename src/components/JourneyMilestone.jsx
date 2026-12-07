export function JourneyMilestone({ id, stage, detail, align = 'left' }) {
  return (
    <div
      className={`journey-milestone journey-milestone--${align}`}
      data-journey-milestone={id}
      data-reached="false"
    >
      <div className="journey-milestone__pill">
        <span className="journey-milestone__num">{id}</span>
        <strong>{stage}</strong>
      </div>

      {detail && <span className="journey-milestone__sub">{detail}</span>}

      <span className="journey-milestone__dot-wrap" data-journey-dot={id} aria-hidden="true">
        <span className="journey-milestone__ring" />
        <span className="journey-milestone__core" />
      </span>
    </div>
  );
}
