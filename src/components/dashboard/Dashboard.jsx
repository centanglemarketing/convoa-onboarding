import { useState } from 'react'
import { HOURS_LABELS, SPAM_LABELS, getGoalLabel } from '../onboarding/constants/onboardingData'
import logoSrc from '../../assets/images/ConvoaLogo.png'
import './dashboard.css'

export default function Dashboard({ state }) {
  const [copied, setCopied] = useState(false)

  const phoneNumber = state?.lineNumber || '—'
  const greeting    = state?.greeting   || '—'
  const hours       = HOURS_LABELS[state?.hrs] || '—'
  const transfer    = state?.transferPhone || '—'
  const goals       = (state?.goalOrder?.length ? state.goalOrder : state?.goals || []).map(getGoalLabel).join(', ') || '—'
  const spam        = SPAM_LABELS[state?.spam ?? 1] || '—'
  const biz         = state?.biz || 'your business'

  function copyNumber() {
    navigator.clipboard.writeText(phoneNumber).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="db-app">

      {/* ── LEFT NAV ── */}
      <nav className="db-nav">
        <div className="db-nav-logo">
          <img src={logoSrc} alt="Convoa" style={{ height: 22, width: 'auto', display: 'block' }} />
        </div>
        <div className="db-nav-menu">
          <div className="db-nav-item db-active">
            <svg className="db-nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="1" y="1" width="6" height="6" rx="1"/><rect x="9" y="1" width="6" height="6" rx="1"/>
              <rect x="1" y="9" width="6" height="6" rx="1"/><rect x="9" y="9" width="6" height="6" rx="1"/>
            </svg>
            Dashboard
          </div>
          {[
            { label: 'Conversations', icon: <path d="M14 10.5c0 .28-.06.55-.19.8-.12.25-.3.48-.52.67-.37.33-.77.49-1.2.49-.3 0-.63-.07-.98-.23a9.6 9.6 0 0 1-.98-.56 16.9 16.9 0 0 1-.94-.77 16.5 16.5 0 0 1-.76-.93 9.9 9.9 0 0 1-.56-.97c-.15-.34-.23-.67-.23-.97 0-.29.06-.57.18-.82.12-.26.3-.49.55-.7C8.74 5.1 9.07 5 9.42 5c.13 0 .26.03.38.08.12.06.23.14.32.27l1.1 1.55c.09.12.15.23.2.34.04.1.07.2.07.3 0 .12-.04.24-.1.36-.06.11-.15.23-.26.34l-.36.37a.25.25 0 0 0-.07.18c0 .04.01.07.02.11.02.04.04.07.06.1.17.31.37.6.6.87.23.27.47.54.73.8.26.26.53.5.8.73.28.22.57.42.88.6.04.02.07.04.11.05.04.01.08.02.12.02a.26.26 0 0 0 .19-.08l.36-.35c.12-.12.23-.2.35-.26.11-.06.22-.09.35-.09.09 0 .19.02.3.07.1.05.21.11.33.2l1.57 1.12c.13.09.22.2.27.32.05.12.07.25.07.38Z"/> },
            { label: 'Services', chevron: true, icon: <><path d="M6 2h4M8 2v12M4 6l4-4 4 4M3 14h10"/></> },
            { label: 'Outbounds', chevron: true, icon: <><circle cx="8" cy="5.5" r="3"/><path d="M2 14c0-2.76 2.69-5 6-5s6 2.24 6 5"/><path d="M13 1.5l2-1.5v3"/></> },
            { label: 'Assistants', icon: <><circle cx="8" cy="6" r="3"/><path d="M2 14c0-3.31 2.69-6 6-6s6 2.69 6 6"/></> },
            { label: 'Integrations', icon: <><rect x="2" y="5" width="5" height="5" rx="1"/><rect x="9" y="5" width="5" height="5" rx="1"/><path d="M4.5 5V3.5A1.5 1.5 0 0 1 6 2h4a1.5 1.5 0 0 1 1.5 1.5V5M4.5 10v2.5A1.5 1.5 0 0 0 6 14h4a1.5 1.5 0 0 0 1.5-1.5V10"/></> },
            { label: 'Company', icon: <><path d="M13 11v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2"/><rect x="7" y="2" width="7" height="5" rx="1"/></> },
            { label: 'Teams', icon: <><path d="M14 7.5A6.5 6.5 0 1 1 7.5 1"/><path d="M10 2h4v4"/><path d="M14 2l-4 4"/></> },
          ].map(({ label, icon, chevron }) => (
            <div key={label} className="db-nav-item">
              <svg className="db-nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">{icon}</svg>
              {label}
              {chevron && (
                <svg className="db-chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4.5 3l3 3-3 3"/>
                </svg>
              )}
            </div>
          ))}
        </div>
        <div className="db-nav-footer">
          <div className="db-minutes-used">
            <span>Minutes Used</span>
            <span className="db-minutes-val">10/13500</span>
          </div>
          <div className="db-user-row">
            <div className="db-avatar">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#aaa" strokeWidth="1.5">
                <circle cx="8" cy="6" r="3"/><path d="M2 14c0-3.31 2.69-6 6-6s6 2.69 6 6"/>
              </svg>
            </div>
            <span className="db-username">demo_user</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#888" strokeWidth="1.5" style={{ opacity: 0.4 }}>
              <path d="M3 4.5l3 3 3-3"/>
            </svg>
          </div>
        </div>
      </nav>

      {/* ── MAIN CONTENT ── */}
      <main className="db-main">

        {/* Alert Banner */}
        <div className="db-alert-banner">
          <div className="db-alert-header">
            <div className="db-alert-dot" />
            <span className="db-alert-title">Your bot is live but not fully configured</span>
          </div>
          <div className="db-alert-body">It can answer calls but can't tell callers what services you offer yet.</div>
          <span className="db-alert-cta">Complete setup →</span>
        </div>

        {/* Phone Number Card */}
        <div className="db-card">
          <div className="db-card-label">Your Convoa Number</div>
          <div className="db-phone-number">{phoneNumber}</div>
          <div className="db-phone-badges">
            <div className="db-badge-live">
              <div className="db-live-dot" />
              Live — calls answered
            </div>
            <button className="db-badge-copy" onClick={copyNumber}>
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1.4">
                <rect x="3.5" y="3.5" width="6" height="6" rx="1"/><path d="M1.5 7.5v-6h6"/>
              </svg>
              {copied ? 'Copied!' : 'Copy number'}
            </button>
          </div>
          <div className="db-test-call-box">
            <div className="db-test-call-title">Make a test call</div>
            <div className="db-test-call-desc">Call your Convoa number now and hear how it sounds. Try asking about a leaking pipe.</div>
            <button className="db-btn-dialer">Open dialer</button>
          </div>
        </div>

        {/* Recent Calls */}
        <div className="db-card">
          <div className="db-section-label">Recent Calls</div>
          <div className="db-empty-state">
            <div className="db-empty-icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#666" strokeWidth="1.5">
                <path d="M22 18.5c0 .48-.1.95-.32 1.4-.22.44-.52.85-.9 1.18-.64.58-1.34.86-2.07.86-.52 0-1.08-.13-1.7-.4a16.6 16.6 0 0 1-1.7-.97 29.3 29.3 0 0 1-1.63-1.34 28.7 28.7 0 0 1-1.33-1.62 17.2 17.2 0 0 1-.97-1.69c-.27-.59-.4-1.15-.4-1.68 0-.5.1-.98.32-1.43.22-.45.52-.86.96-1.21.62-.43 1.28-.64 1.98-.64.27 0 .54.06.78.17.25.12.47.29.64.55l2.2 3.1c.16.22.28.42.36.6.08.18.13.35.13.5 0 .2-.06.4-.17.6-.11.2-.26.4-.46.59l-.62.63a.44.44 0 0 0-.13.32c0 .06.02.12.04.18.03.06.06.12.1.18.3.55.65 1.07 1.05 1.55.4.48.82.95 1.27 1.4.45.45.92.87 1.4 1.27.48.4 1 .74 1.55 1.05.06.03.12.07.18.1.06.02.12.03.2.03a.45.45 0 0 0 .33-.13l.62-.61c.2-.2.4-.34.6-.44.2-.1.39-.14.6-.14.16 0 .33.03.52.1.18.07.37.18.57.34l3.13 2.23c.26.18.44.4.55.65.1.25.15.5.15.77Z"/>
              </svg>
            </div>
            <div className="db-empty-title">No calls yet</div>
            <div className="db-empty-desc">Make a test call to see how summaries look.</div>
          </div>
        </div>

        {/* Bot Configuration */}
        <div className="db-card">
          <div className="db-section-label">Bot Configuration</div>
          {[
            { label: 'AI name', value: 'Alex' },
            { label: 'Greeting callers hear', value: greeting, italic: true },
            { label: 'Active hours', value: hours },
            { label: 'Transfer to', value: transfer || '—' },
            { label: 'Goals', value: goals },
            { label: 'Spam filter', value: spam },
          ].map(({ label, value, italic }) => (
            <div key={label} className="db-config-row">
              <span className="db-config-label">{label}</span>
              <span className={`db-config-value${italic ? ' db-italic' : ''}`}>{italic ? `"${value}"` : value}</span>
            </div>
          ))}
          <button className="db-btn-edit">Edit bot settings →</button>
        </div>

        {/* Founding Customer */}
        <div className="db-founding-banner">
          <div className="db-founding-tag">Founding customer</div>
          <div className="db-founding-text">Your DataQuartz contact is reachable directly. Number is in your welcome email. Your feedback shapes what we build next.</div>
        </div>

      </main>

      {/* ── RIGHT SIDEBAR ── */}
      <aside className="db-sidebar">
        <div className="db-sidebar-section-label">Setup Progress</div>
        <div className="db-progress-pct">30%</div>
        <div className="db-progress-sub">3 of 9 complete</div>
        <div className="db-progress-track">
          <div className="db-progress-fill" />
        </div>

        <div className="db-group-label">Before Your Second Call</div>
        {[
          { title: 'How we reach you after calls', desc: 'Push, SMS, or email — not set yet.', cta: 'Set up →', orange: true },
          { title: 'Your services list', desc: 'So callers can ask "do you do X?"', cta: 'Add services →', orange: true },
          { title: 'Emergency criteria', desc: 'What triggers an immediate transfer?', cta: 'Define →', orange: true },
        ].map((item, i) => (
          <div key={i} className="db-setup-item">
            <div className="db-step-num">{i + 1}</div>
            <div>
              <div className="db-setup-title">{item.title}</div>
              <div className="db-setup-desc">{item.desc}</div>
              <span className={`db-setup-cta${item.orange ? ' db-orange' : ''}`}>{item.cta}</span>
            </div>
          </div>
        ))}

        <div className="db-group-label" style={{ marginTop: 14 }}>When You Have Time</div>
        {[
          { title: 'Pricing & packages', desc: 'Helps the bot qualify leads.', cta: 'Add →' },
          { title: 'Service area', desc: 'Which locations do you cover?', cta: 'Set →' },
          { title: 'Calendar sync', desc: 'Connect Google Calendar or iCal.', cta: 'Connect →' },
          { title: 'Keep your existing number', desc: 'Forward calls from your current number.', cta: 'Set up forwarding →' },
        ].map((item, i) => (
          <div key={i} className="db-setup-item">
            <div className="db-step-num">{i + 4}</div>
            <div>
              <div className="db-setup-title">{item.title}</div>
              <div className="db-setup-desc">{item.desc}</div>
              <span className="db-setup-cta">{item.cta}</span>
            </div>
          </div>
        ))}

        <div className="db-done-label">Done</div>
        {['Phone line active', 'Transfer number set', 'Business hours configured'].map(title => (
          <div key={title} className="db-setup-item db-done-item">
            <div className="db-step-num db-done">✓</div>
            <div><div className="db-setup-title">{title}</div></div>
          </div>
        ))}
      </aside>

    </div>
  )
}
