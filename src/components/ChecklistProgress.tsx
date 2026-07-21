interface ChecklistProgressProps {
  completed: number
  total: number
  isComplete: boolean
  onReset: () => void
}

export function ChecklistProgress({
  completed,
  total,
  isComplete,
  onReset,
}: ChecklistProgressProps) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <div className={`checklist-progress${isComplete ? ' is-complete' : ''}`} aria-live="polite">
      <div className="checklist-progress__copy">
        <p className="checklist-progress__label">Tu checklist</p>
        <p className="checklist-progress__status">
          {isComplete ? '¡Todo preparado!' : `${completed} de ${total} preparados`}
        </p>
      </div>
      <div
        className="checklist-progress__track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={completed}
        aria-label={`Progreso de la checklist: ${completed} de ${total}`}
      >
        <span className="checklist-progress__fill" style={{ width: `${percent}%` }} />
      </div>
      {completed > 0 ? (
        <button type="button" className="checklist-progress__reset" onClick={onReset}>
          Reiniciar checklist
        </button>
      ) : null}
    </div>
  )
}
