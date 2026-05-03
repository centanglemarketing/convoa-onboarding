import StepHeader from './StepHeader'
import StepLayout from './StepLayout'

const OPTS = [
  { id: '24/7',         l: 'All hours, 24/7',    s: 'Convoa answers every call, any time' },
  { id: 'after-hours',  l: 'After-hours only',   s: 'Convoa handles calls outside your business hours' },
  { id: 'business',     l: 'Business hours only', s: 'Active during the hours you set' },
]

export default function Step5_Coverage({ state, setState, onNext, onBack, onSkip }) {
  function pick(id) {
    setState(s => ({ ...s, hrs: id }))
  }

  return (
    <StepLayout
      header={<StepHeader tag="Coverage hours" words={['When', 'should', 'Convoa', 'be', 'active?']} />}
      nav={
        <div className="ob-nav cb">
          <button className="ob-btn-back" onClick={onBack}>Back</button>
          <span className="ob-skip-lnk" onClick={onSkip}>Skip Setup</span>
          <button className="ob-btn-pri" onClick={onNext}>Continue <span>→</span></button>
        </div>
      }
    >
      <div className="ob-subhead cb">
        We've picked the most common setting for your business type.
      </div>

      <div className="ob-tiles cb">
        {OPTS.map(o => (
          <div
            key={o.id}
            className={`ob-tile${state.hrs === o.id ? ' ob-sel' : ''}`}
            onClick={() => pick(o.id)}
          >
            <div>
              <div className="ob-tl">
                {o.l}
                {o.id === '24/7' && <span className="ob-bdg">Default for your trade</span>}
              </div>
              <div className="ob-ts">{o.s}</div>
            </div>
          </div>
        ))}
      </div>

      {state.hrs === 'after-hours' && (
        <div className="ob-hint cb">
          <strong>During business hours,</strong> calls ring through to you as normal.
        </div>
      )}
      {state.hrs === 'business' && (
        <div className="ob-hint cb">
          Calls outside your business hours go to voicemail.
        </div>
      )}
    </StepLayout>
  )
}
