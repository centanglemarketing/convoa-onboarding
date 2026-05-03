import StepHeader from './StepHeader'
import StepLayout from './StepLayout'

export default function Step8_Team({ onNext, onBack, onSkip }) {
  return (
    <StepLayout
      header={<StepHeader tag="Your team" words={['Want', 'to', 'add', 'your', 'team?']} />}
      nav={
        <div className="ob-nav cb">
          <button className="ob-btn-back" onClick={onBack}>Back</button>
          <span className="ob-skip-lnk" onClick={onSkip}>Skip Setup</span>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
            <button className="ob-btn-pri" onClick={onNext}>Add and continue <span>→</span></button>
            <span className="ob-skip-lnk" onClick={onNext}>Skip for now</span>
          </div>
        </div>
      }
    >
      <div className="ob-subhead cb">
        They'll get access to call summaries and the dashboard. You can do this later.
      </div>

      <div className="ob-field cb">
        <label className="ob-field-label">Team member email</label>
        <input
          className="ob-inp"
          type="email"
          placeholder="e.g. sarah@metroflow.com"
        />
      </div>
    </StepLayout>
  )
}
