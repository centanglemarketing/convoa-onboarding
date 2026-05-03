import StepHeader from './StepHeader'
import StepLayout from './StepLayout'
import { SPAM_LABELS, SPAM_SUBS } from '../constants/onboardingData'

export default function Step7_Spam({ state, setState, onNext, onBack, onSkip }) {
  return (
    <StepLayout
      header={<StepHeader tag="Spam filtering" words={['How', 'aggressively', 'should', 'we', 'filter', 'spam?']} />}
      nav={
        <div className="ob-nav cb">
          <button className="ob-btn-back" onClick={onBack}>Back</button>
          <span className="ob-skip-lnk" onClick={onSkip}>Skip Setup</span>
          <button className="ob-btn-pri" onClick={onNext}>Continue <span>→</span></button>
        </div>
      }
    >
      <div className="ob-subhead cb">
        You choose the tradeoff. Too tight and you might miss a real customer.
      </div>

      <div className="ob-spam-label cb">{SPAM_LABELS[state.spam]}</div>
      <div className="ob-spam-sub cb">{SPAM_SUBS[state.spam]}</div>

      <div className="ob-slider-row cb">
        <span>Permissive</span>
        <span>Balanced</span>
        <span>Aggressive</span>
      </div>

      <input
        type="range"
        className="ob-slider cb"
        min="0"
        max="2"
        step="1"
        value={state.spam}
        onChange={e => setState(s => ({ ...s, spam: parseInt(e.target.value) }))}
      />
    </StepLayout>
  )
}
