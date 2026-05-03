import { useState } from 'react'
import StepHeader from './StepHeader'
import StepLayout from './StepLayout'
import { HOURS_LABELS, SPAM_LABELS, getGoalLabel } from '../constants/onboardingData'

export default function StepFinal_Review({ state, setState, onNext, onBack }) {
  const [editing, setEditing] = useState(false)
  const [draftGreeting, setDraftGreeting] = useState(state.greeting)

  function startEdit() { setEditing(true) }
  function stopEdit() {
    setState(s => ({ ...s, greeting: draftGreeting }))
    setEditing(false)
  }

  const orderedGoals = state.goalOrder.length ? state.goalOrder : state.goals
  const goalsText = orderedGoals.map(getGoalLabel).join(', ') || 'None selected'

  return (
    <StepLayout
      header={<StepHeader tag="Almost done" words={["Here's", 'what', "we've", 'set', 'up.']} />}
      nav={
        <div className="ob-nav cb">
          <button className="ob-btn-back" onClick={onBack}>Back</button>
          <button className="ob-btn-pri" onClick={onNext}>Go live <span>→</span></button>
        </div>
      }
    >
      <div className="ob-subhead cb">
        Confirm the greeting — click to edit. Everything else can be changed in your dashboard.
      </div>

      <div
        style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,.3)', letterSpacing: '.06em', textTransform: 'uppercase', marginBottom: '.4rem' }}
        className="cb"
      >
        Greeting your callers will hear
      </div>

      <div
        className={`ob-greeting-box cb${editing ? ' ob-editing' : ''}`}
        onClick={!editing ? startEdit : undefined}
      >
        <div className="ob-g-label">First words every caller hears</div>
        {editing ? (
          <textarea
            className="ob-g-textarea"
            rows={2}
            value={draftGreeting}
            autoFocus
            onChange={e => setDraftGreeting(e.target.value)}
            onBlur={stopEdit}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); stopEdit() } }}
          />
        ) : (
          <>
            <div className="ob-g-text">{state.greeting}</div>
            <div className="ob-g-hint">Click to edit</div>
            <span className="ob-g-edit-icon">✎</span>
          </>
        )}
      </div>

      <div className="ob-sec-lbl cb">Summary</div>

      <div className="ob-sum-rows cb">
        <div className="ob-sum-row"><span className="ob-sum-l">Business</span><span className="ob-sum-v">{state.biz || '—'}</span></div>
        <div className="ob-sum-row"><span className="ob-sum-l">Convoa number</span><span className="ob-sum-v">{state.lineNumber || '—'}</span></div>
        <div className="ob-sum-row"><span className="ob-sum-l">Active hours</span><span className="ob-sum-v">{HOURS_LABELS[state.hrs] || '—'}</span></div>
        <div className="ob-sum-row"><span className="ob-sum-l">Transfer to</span><span className="ob-sum-v">{state.transferPhone || '—'}</span></div>
        <div className="ob-sum-row"><span className="ob-sum-l">Goals</span><span className="ob-sum-v" style={{ fontWeight: 400 }}>{goalsText}</span></div>
        <div className="ob-sum-row"><span className="ob-sum-l">Spam filter</span><span className="ob-sum-v">{SPAM_LABELS[state.spam]}</span></div>
      </div>
    </StepLayout>
  )
}
