import StepHeader from './StepHeader'
import StepLayout from './StepLayout'
import { GOALS, getProfile, getGoalLabel } from '../constants/onboardingData'

export default function Step4_Goals({ state, setState, onNext, onBack, onSkip, onRerender }) {
  const profile = getProfile(state.cat, state.sub)

  function toggle(id) {
    setState(s => {
      const has = s.goals.includes(id)
      const goals = has ? s.goals.filter(g => g !== id) : [...s.goals, id]
      const goalOrder = has ? s.goalOrder.filter(g => g !== id) : [...s.goalOrder, id]
      return { ...s, goals, goalOrder }
    })
  }

  function move(i, d) {
    setState(s => {
      const ni = i + d
      if (ni < 0 || ni >= s.goalOrder.length) return s
      const go = [...s.goalOrder]
      ;[go[i], go[ni]] = [go[ni], go[i]]
      return { ...s, goalOrder: go }
    })
  }

  return (
    <StepLayout
      header={<StepHeader tag="Your goals" words={['What', 'should', 'Convoa', 'focus', 'on?']} />}
      nav={
        <div className="ob-nav cb">
          <button className="ob-btn-back" onClick={onBack}>Back</button>
          <span className="ob-skip-lnk" onClick={onSkip}>Skip Setup</span>
          <button className="ob-btn-pri" onClick={onNext}>Continue <span>→</span></button>
        </div>
      }
    >
      <div className="ob-subhead cb">
        Select everything that applies. Reorder by priority if you choose more than one.
      </div>

      <div className="ob-tiles cb">
        {GOALS.map(g => {
          const sel = state.goals.includes(g.id)
          const rec = profile.rec === g.id
          return (
            <div key={g.id} className={`ob-tile${sel ? ' ob-sel' : ''}`} onClick={() => toggle(g.id)}>
              <div>
                <div className="ob-tl">
                  {g.l}
                  {rec && <span className="ob-bdg">Recommended</span>}
                </div>
                <div className="ob-ts">{g.s}</div>
              </div>
            </div>
          )
        })}
      </div>

      {state.goalOrder.length > 1 && (
        <>
          <div className="ob-sec-lbl">Priority order</div>
          {state.goalOrder.map((gid, i) => (
            <div key={gid} className="ob-rank-item">
              <span className="ob-rank-n">#{i + 1}</span>
              <span className="ob-rank-l">{getGoalLabel(gid)}</span>
              <div className="ob-arrs">
                {i > 0
                  ? <button className="ob-arr" onClick={() => move(i, -1)}>▲</button>
                  : <div style={{ height: 21 }} />}
                {i < state.goalOrder.length - 1
                  ? <button className="ob-arr" onClick={() => move(i, 1)}>▼</button>
                  : <div style={{ height: 21 }} />}
              </div>
            </div>
          ))}
        </>
      )}
    </StepLayout>
  )
}
