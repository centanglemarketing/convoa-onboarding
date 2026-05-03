import { useState } from 'react'
import StepHeader from './StepHeader'
import StepLayout from './StepLayout'
import { CATS, getProfile } from '../constants/onboardingData'

export default function Step1_BusinessType({ state, setState, onNext, onBack, onSkip }) {
  const [otherText, setOtherText] = useState(state.catOther || '')

  function pickCat(id) {
    const p = getProfile(id, null)
    setState(s => ({ ...s, cat: id, sub: null, hrs: p.h, goals: [], goalOrder: [], pn: p.pn, pd: p.pd }))
  }

  function handleOtherText(val) {
    setOtherText(val)
    setState(s => ({ ...s, catOther: val }))
  }

  return (
    <StepLayout
      header={<StepHeader tag="Your business type" words={['What', 'kind', 'of', 'business', 'are', 'you?']} />}
      nav={
        <div className="ob-nav cb">
          <button className="ob-btn-back" onClick={onBack}>Back</button>
          <span className="ob-skip-lnk" onClick={onSkip}>Skip Setup</span>
          <button className="ob-btn-pri" onClick={onNext}>Continue <span>→</span></button>
        </div>
      }
    >
      <div className="ob-subhead cb">
        We'll ask about your specific type next. This sets your smart defaults.
      </div>

      <div className="ob-tiles-scroll cb">
        <div className="ob-tiles">
          {CATS.map(c => {
            const isOther = c.id === 'other'
            const selected = state.cat === c.id
            return (
              <div
                key={c.id}
                className={`ob-tile ob-tile-expand${selected ? ' ob-sel' : ''}`}
                onClick={() => pickCat(c.id)}
              >
                <span className="ob-tile-icon">{c.ic}</span>
                <div style={{ flex: 1 }}>
                  <div className="ob-tl">{c.l}</div>
                  <div className="ob-ts">{c.s}</div>
                  {isOther && selected && (
                    <input
                      className="ob-inp ob-tile-inp"
                      type="text"
                      placeholder="e.g. Wedding photography, auto repair..."
                      value={otherText}
                      onChange={e => handleOtherText(e.target.value)}
                      onClick={e => e.stopPropagation()}
                      autoFocus
                    />
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </StepLayout>
  )
}
