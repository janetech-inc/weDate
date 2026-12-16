/** Segmented progress: `step` of `total` segments filled. */
export function ProgressBar({ step, total }: { step: number; total: number }) {
  return (
    <div
      className="progress"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={step}
      aria-label={`Step ${step} of ${total}`}
    >
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`progress-seg${i < step ? ' is-on' : ''}`} />
      ))}
    </div>
  );
}
