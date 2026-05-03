import { useEffect, useRef } from 'react'
import { brushPath } from './constants/onboardingData'
import logoSrc from '../../assets/images/ConvoaLogo.png'

function buildQuoteLines(quote) {
  const words = quote.split(' ')
  const mid = Math.ceil(words.length / 2)
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')].filter(Boolean)
}

export default function OnboardingLeft({ copy, illustrationSrc, onQuoteRef, onTagRef }) {
  const tagRef = useRef(null)
  const quoteRef = useRef(null)

  useEffect(() => {
    if (onTagRef) onTagRef(tagRef.current)
    if (onQuoteRef) onQuoteRef(quoteRef.current, buildQuoteLines)
  }, [])

  const lines = buildQuoteLines(copy.quote)

  return (
    <div className="ob-left">
      <svg
        className="ob-illus-svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMinYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="ob-brush-clip" clipPathUnits="userSpaceOnUse">
            {[0, 1, 2, 3, 4].map(i => (
              <path key={i} className={`ob-bs${i}`} d={brushPath(i)} />
            ))}
          </clipPath>
        </defs>
        <image
          href={illustrationSrc}
          x="0" y="10"
          width="80" height="55"
          preserveAspectRatio="xMinYMid meet"
          clipPath="url(#ob-brush-clip)"
        />
      </svg>

      <div className="ob-vignette" />

      <div className="ob-wm">
        <span className="ob-wm-inner">
          <img src={logoSrc} alt="Convoa" style={{ height: 22, width: 'auto', display: 'block' }} />
        </span>
      </div>

      <div className="ob-lc">
        <div className="ob-left-tag">
          <span className="ob-left-tag-inner" ref={tagRef}>{copy.tag}</span>
        </div>
        <div className="ob-left-quote" ref={quoteRef}>
          {lines.map((line, i) => (
            <span key={i} className="ob-lq-line">
              <span className="ob-lq-inner">{line}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
