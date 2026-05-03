export default function StepLayout({ header, nav, children }) {
  return (
    <div className="ob-step-layout">
      <div className="ob-step-layout-head">{header}</div>
      <div className="ob-step-layout-body">{children}</div>
      <div className="ob-step-layout-nav">{nav}</div>
    </div>
  )
}
