export default function StepHeader({ tag, words }) {
  return (
    <>
      {/* <div className="ob-step-tag">
        <span className="ob-step-tag-inner">{tag}</span>
      </div> */}
      <div className="ob-headline">
        {words.map((w, i) => (
          <span key={i} className="ob-hl-word">
            <span className="ob-hl-word-inner">{w}</span>
          </span>
        ))}
      </div>
    </>
  )
}
