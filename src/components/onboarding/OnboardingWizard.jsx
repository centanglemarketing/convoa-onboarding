import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { LEFT_COPY, TOTAL_STEPS, buildGreeting, getAreaCode, SUBS } from './constants/onboardingData'
import { useOnboardingAnimation } from './hooks/useOnboardingAnimation'
import OnboardingLeft from './OnboardingLeft'
import step1Img   from '../../assets/images/OnboardingStep1.png'
import step2Img   from '../../assets/images/OnboardingStep2.png'
import step2aImg  from '../../assets/images/OnboardingStep2a.png'
import step2bImg  from '../../assets/images/OnboardingStep2b.png'
import step2cImg  from '../../assets/images/OnboardingStep2c.png'
import step2dImg  from '../../assets/images/OnboardingStep2d.png'
import step3Img   from '../../assets/images/OnboardingStep3.png'
import step4Img   from '../../assets/images/OnboardingStep4.png'
import step5Img   from '../../assets/images/OnboardingStep5.png'
import step6Img   from '../../assets/images/OnboardingStep6.png'
import step7Img   from '../../assets/images/OnboardingStep7.png'
import step9Img   from '../../assets/images/OnboardingStep9.png'
import step10Img  from '../../assets/images/OnboardingStep10.png'
import step11Img  from '../../assets/images/OnboardingStep11.png'

// Specialty image varies by selected business category
const SPECIALTY_IMAGES = { home: step2aImg, health: step2bImg, hosp: step2cImg, pro: step2dImg }

const STEP_IMAGES = [
  step1Img,   // 0 — Business Name
  step2Img,   // 1 — Business Type
  null,       // 2 — Specialty (dynamic, see getStepImage)
  step3Img,   // 3 — Team Size
  step4Img,   // 4 — Goals
  step5Img,   // 5 — Coverage
  step6Img,   // 6 — Transfer
  step7Img,   // 7 — Spam
  step9Img,   // 8 — Team
  step10Img,  // 9 — Review
  step11Img,  // 10 — Complete
]

function getStepImage(step, cat) {
  if (step === 2) return SPECIALTY_IMAGES[cat] || step2aImg
  return STEP_IMAGES[Math.min(step, STEP_IMAGES.length - 1)]
}
import Step0_BusinessName from './steps/Step0_BusinessName'
import Step1_BusinessType from './steps/Step1_BusinessType'
import Step2_Specialty from './steps/Step2_Specialty'
import Step3_TeamSize from './steps/Step3_TeamSize'
import Step4_Goals from './steps/Step4_Goals'
import Step5_Coverage from './steps/Step5_Coverage'
import Step6_Transfer from './steps/Step6_Transfer'
import Step7_Spam from './steps/Step7_Spam'
import Step8_Team from './steps/Step8_Team'
import StepFinal_Review from './steps/StepFinal_Review'
import StepComplete from './steps/StepComplete'
import './styles/onboarding.css'

const INITIAL_STATE = {
  biz: '',
  zip: '',
  cat: null,
  catOther: '',
  sub: null,
  subOther: '',
  team: null,
  goals: [],
  goalOrder: [],
  hrs: '24/7',
  transferPhone: '',
  spam: 1,
  greeting: '',
  lineNumber: null,
}

export default function OnboardingWizard({ onDashboard }) {
  const [formState, setFormState] = useState(INITIAL_STATE)
  // displayStep: what's currently rendered — only changes after slide-out completes
  const [displayStep, setDisplayStep] = useState(0)
  // logicalStep: drives progress bar, updates immediately on click
  const [logicalStep, setLogicalStep] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  // containerRef scopes gsap.context to the right panel
  const containerRef = useRef(null)
  // scrRef is the direct animated element (slide in/out)
  const scrRef = useRef(null)
  const tagRef = useRef(null)
  const quoteRef = useRef(null)
  const buildLinesRef = useRef(null)
  const formStateRef = useRef(formState)
  formStateRef.current = formState

  const { animateFirstLoad, transitionStep, animateLeftCopy, animateRightContent, kill } = useOnboardingAnimation()

  useEffect(() => {
    animateFirstLoad()
    return kill
  }, [])

  function handleTagRef(el) { tagRef.current = el }
  function handleQuoteRef(el, buildLines) {
    quoteRef.current = el
    buildLinesRef.current = buildLines
  }

  function updateLeftCopy(stepIndex) {
    const idx = Math.min(stepIndex, LEFT_COPY.length - 1)
    const copy = LEFT_COPY[idx]
    if (!tagRef.current || !quoteRef.current) return
    animateLeftCopy(tagRef.current, quoteRef.current, copy, (quote, el) => {
      if (!buildLinesRef.current) return
      const lines = buildLinesRef.current(quote)
      el.innerHTML = lines
        .map(l => `<span class="ob-lq-line"><span class="ob-lq-inner">${l}</span></span>`)
        .join('')
    })
  }

  function getNextStep(cur, s) {
    let next = cur + 1
    if (cur === 1 && (s.cat === 'other' || !SUBS[s.cat])) next = 3
    if (cur === 7 && s.team === 'solo') next = 9
    return next
  }

  function getPrevStep(cur, s) {
    let prev = cur - 1
    if (cur === 3 && (s.cat === 'other' || !SUBS[s.cat])) prev = 1
    if (cur === 9 && s.team === 'solo') prev = 7
    return Math.max(0, prev)
  }

  function goNext() {
    const cur = logicalStep
    const s = formStateRef.current
    const next = getNextStep(cur, s)

    if (next === 9) {
      const updated = {
        ...s,
        lineNumber: s.lineNumber || `(${getAreaCode('')}) 555-0${Math.floor(Math.random() * 900 + 100)}`,
        greeting: s.greeting || buildGreeting(s.biz),
      }
      setFormState(updated)
      formStateRef.current = updated
    }

    setLogicalStep(next)

    transitionStep('fwd', scrRef.current, containerRef.current, () => {
      setDisplayStep(next)       // React re-renders new step content
      updateLeftCopy(next)
    })
  }

  function goBack() {
    const cur = logicalStep
    const prev = getPrevStep(cur, formStateRef.current)
    setLogicalStep(prev)

    transitionStep('back', scrRef.current, containerRef.current, () => {
      setDisplayStep(prev)
      updateLeftCopy(prev)
    })
  }

  function goLive() {
    setLogicalStep(10)
    updateLeftCopy(9)
    const scr = scrRef.current
    gsap.to(scr, {
      y: -20,
      opacity: 0,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: () => {
        setIsComplete(true)
        requestAnimationFrame(() => requestAnimationFrame(() => {
          gsap.set(scr, { y: 20, opacity: 0 })
          gsap.to(scr, { y: 0, opacity: 1, duration: 0.38, ease: 'cubic-bezier(0.22,1,0.36,1)' })
          animateRightContent(containerRef.current)
        }))
      },
    })
  }

  function handleRerender() {
    animateRightContent(containerRef.current)
  }

  function goSkip() {
    const s = formStateRef.current
    setFormState(prev => ({
      ...prev,
      lineNumber: prev.lineNumber || `(${getAreaCode('')}) 555-0${Math.floor(Math.random() * 900 + 100)}`,
      greeting: prev.greeting || buildGreeting(s.biz),
    }))
    goLive()
  }

  const progressPct = ((logicalStep + 1) / TOTAL_STEPS) * 100

  function renderStep() {
    const props = {
      state: formState,
      setState: setFormState,
      onNext: goNext,
      onBack: goBack,
      onSkip: goSkip,
      onRerender: handleRerender,
    }

    if (isComplete) return <StepComplete state={formState} onDashboard={() => onDashboard?.(formState)} />

    switch (displayStep) {
      case 0:  return <Step0_BusinessName {...props} />
      case 1:  return <Step1_BusinessType {...props} />
      case 2:  return <Step2_Specialty {...props} />
      case 3:  return <Step3_TeamSize {...props} />
      case 4:  return <Step4_Goals {...props} />
      case 5:  return <Step5_Coverage {...props} />
      case 6:  return <Step6_Transfer {...props} />
      case 7:  return <Step7_Spam {...props} />
      case 8:  return <Step8_Team {...props} />
      case 9:  return <StepFinal_Review {...props} onNext={goLive} />
      default: return <StepComplete state={formState} />
    }
  }

  return (
    <div className="ob-screen">
      <OnboardingLeft
        copy={LEFT_COPY[Math.min(logicalStep, LEFT_COPY.length - 1)]}
        illustrationSrc={getStepImage(logicalStep, formState.cat)}
        onTagRef={handleTagRef}
        onQuoteRef={handleQuoteRef}
      />

      <div className="ob-right" ref={containerRef}>
        <div className="ob-prog-bar">
          <div
            className="ob-prog-fill"
            style={{ '--progress-num': isComplete ? 100 : progressPct }}
          />
        </div>

        <div ref={scrRef}>
          {renderStep()}
        </div>
      </div>
    </div>
  )
}
