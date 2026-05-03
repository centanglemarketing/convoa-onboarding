import StepHeader from './StepHeader'
import StepLayout from './StepLayout'
import { HOURS_LABELS } from '../constants/onboardingData'

export default function StepComplete({ state, onDashboard }) {
  return (
    <StepLayout
      header={<StepHeader tag="You're live" words={["Here's", 'what', "we've", 'set', 'up.']} />}
      nav={
        <div className="ob-nav cb">
          <div />
          <button className="ob-btn-pri" style={{ width: '100%', justifyContent: 'center' }} onClick={onDashboard}>
            Go to your dashboard <span>→</span>
          </button>
        </div>
      }
    >
      <div className="ob-complete-wrap cb">
        <div className="ob-complete-circle">✓</div>
        <div className="ob-complete-title">You're live.</div>
        <div className="ob-complete-sub">Calls to your Convoa number are being answered right now.</div>
      </div>

      <div className="ob-founding cb">
        <div className="ob-founding-t">Founding customer</div>
        <div className="ob-founding-b">Your DataQuartz contact is reachable directly. Your feedback shapes what we build next.</div>
      </div>

      <div className="ob-sum-rows cb">
        <div className="ob-sum-row">
          <span className="ob-sum-l">Your number</span>
          <span className="ob-sum-v" style={{ fontSize: 16, fontWeight: 600, color: '#49B29D' }}>{state.lineNumber || '—'}</span>
        </div>
        <div className="ob-sum-row">
          <span className="ob-sum-l">Active hours</span>
          <span className="ob-sum-v">{HOURS_LABELS[state.hrs] || '—'}</span>
        </div>
        <div className="ob-sum-row">
          <span className="ob-sum-l">Transfer to</span>
          <span className="ob-sum-v">{state.transferPhone || '—'}</span>
        </div>
      </div>
    </StepLayout>
  )
}
