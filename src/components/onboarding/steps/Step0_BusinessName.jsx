import StepHeader from './StepHeader'
import StepLayout from './StepLayout'

export default function Step0_BusinessName({ state, setState, onNext, onSkip }) {
  return (
    <StepLayout
      header={<StepHeader tag="Getting started" words={["What's", 'your', 'business', 'called?']} />}
      nav={
        <div className="ob-nav cb">
          <span className="ob-nav-hint">Takes less than 10 minutes</span>
          <span className="ob-skip-lnk" onClick={onSkip}>Skip Setup</span>
          <button className="ob-btn-pri" onClick={onNext}>Continue <span>→</span></button>
        </div>
      }
    >
      <div className="ob-subhead cb">
        We use this to set up your dedicated phone line and configure the greeting your callers will hear.
      </div>

      <div className="ob-field cb">
        <label className="ob-field-label">Business name</label>
        <input
          className="ob-inp"
          type="text"
          placeholder="e.g. Metro Flow Plumbing"
          value={state.biz}
          onChange={e => setState(s => ({ ...s, biz: e.target.value }))}
        />
      </div>

      <div className="ob-field cb">
        <label className="ob-field-label">Zip code</label>
        <div className="ob-zip-row">
          <div className="ob-zip-wrap">
            <input
              className="ob-inp"
              type="text"
              placeholder="e.g. 90210"
              value={state.zip}
              onChange={e => setState(s => ({ ...s, zip: e.target.value }))}
            />
          </div>
          <div className="ob-country-inline">
            <span className="ob-country-name">United States</span>
            <span className="ob-change-link">Change Country</span>
          </div>
        </div>
      </div>
    </StepLayout>
  )
}
