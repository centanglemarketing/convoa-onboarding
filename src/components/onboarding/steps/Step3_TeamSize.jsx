import StepHeader from './StepHeader'
import StepLayout from './StepLayout'

const SIZES = [
  { id: 'solo',  l: 'Just me',     s: 'I handle everything myself' },
  { id: 'small', l: '2-5 people',  s: 'Small crew or family operation' },
  { id: 'med',   l: '6–10 people', s: 'Growing team' },
]

export default function Step3_TeamSize({ state, setState, onNext, onBack, onSkip, onRerender }) {
  function pick(id) {
    setState(s => ({ ...s, team: id }))
  }

  return (
    <StepLayout
      header={<StepHeader tag="Your team" words={['How', 'big', 'is', 'your', 'team?']} />}
      nav={
        <div className="ob-nav cb">
          <button className="ob-btn-back" onClick={onBack}>Back</button>
          <span className="ob-skip-lnk" onClick={onSkip}>Skip Setup</span>
          <button className="ob-btn-pri" onClick={onNext}>Continue <span>→</span></button>
        </div>
      }
    >
      <div className="ob-subhead cb">
        If you have team members we'll show you a step to invite them.
      </div>

      <div className="ob-tiles cb">
        {SIZES.map(x => (
          <div
            key={x.id}
            className={`ob-tile${state.team === x.id ? ' ob-sel' : ''}`}
            onClick={() => pick(x.id)}
          >
            <div>
              <div className="ob-tl">{x.l}</div>
              <div className="ob-ts">{x.s}</div>
            </div>
          </div>
        ))}
      </div>
    </StepLayout>
  )
}
