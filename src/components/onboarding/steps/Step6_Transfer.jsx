import StepHeader from './StepHeader'
import StepLayout from './StepLayout'

export default function Step6_Transfer({ state, setState, onNext, onBack, onSkip }) {
  return (
    <StepLayout
      header={<StepHeader tag="Call transfer" words={['Where', 'should', 'urgent', 'calls', 'go?']} />}
      nav={
        <div className="ob-nav cb">
          <button className="ob-btn-back" onClick={onBack}>Back</button>
          <span className="ob-skip-lnk" onClick={onSkip}>Skip Setup</span>
          <button className="ob-btn-pri" onClick={onNext}>Continue <span>→</span></button>
        </div>
      }
    >
      <div className="ob-subhead cb">
        When a caller needs to speak to you directly, Convoa transfers them here.
      </div>

      <div className="ob-field cb">
        <label className="ob-field-label">Your mobile number</label>
        <input
          className="ob-inp"
          type="tel"
          placeholder="e.g. (602) 555-0142"
          value={state.transferPhone}
          onChange={e => setState(s => ({ ...s, transferPhone: e.target.value }))}
        />
      </div>

      <div className="ob-hint cb">
        You can test the transfer from your dashboard before it goes live.
      </div>
    </StepLayout>
  )
}
