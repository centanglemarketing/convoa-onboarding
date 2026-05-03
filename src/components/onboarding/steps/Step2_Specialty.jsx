import { useState } from 'react'
import StepHeader from './StepHeader'
import StepLayout from './StepLayout'
import { SUBS, getProfile } from '../constants/onboardingData'

export default function Step2_Specialty({ state, setState, onNext, onBack, onSkip }) {
  const subs = SUBS[state.cat]
  if (!subs) { onNext(); return null }

  const [otherText, setOtherText] = useState(state.subOther || '')

  function pickSub(id) {
    const p = getProfile(state.cat, id)
    setState(s => ({ ...s, sub: id, hrs: p.h, goals: [], goalOrder: [], pn: p.pn, pd: p.pd }))
  }

  function handleOtherText(val) {
    setOtherText(val)
    setState(s => ({ ...s, subOther: val }))
  }

  return (
    <StepLayout
      header={<StepHeader tag="Your specialty" words={['Which', 'best', 'describes', 'you?']} />}
      nav={
        <div className="ob-nav cb">
          <button className="ob-btn-back" onClick={onBack}>Back</button>
          <span className="ob-skip-lnk" onClick={onSkip}>Skip Setup</span>
          <button className="ob-btn-pri" onClick={onNext}>Continue <span>→</span></button>
        </div>
      }
    >
      <div className="ob-subhead cb">
        Pick the closest match — you can adjust everything in your dashboard.
      </div>

      <div className="ob-tiles-2 cb">
        {subs.map(sub => {
          const isOther = sub.id.endsWith('_other')
          const selected = state.sub === sub.id
          return (
            <div
              key={sub.id}
              className={`ob-tile-sm ob-tile-expand${selected ? ' ob-sel' : ''}${isOther && selected ? ' ob-tile-expand-full' : ''}`}
              onClick={() => pickSub(sub.id)}
            >
              <div className="ob-tl">{sub.l}</div>
              {isOther && selected && (
                <input
                  className="ob-inp ob-tile-inp"
                  type="text"
                  placeholder="Describe your specialty..."
                  value={otherText}
                  onChange={e => handleOtherText(e.target.value)}
                  onClick={e => e.stopPropagation()}
                  autoFocus
                />
              )}
            </div>
          )
        })}
      </div>
    </StepLayout>
  )
}
