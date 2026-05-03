import { useRef } from 'react'
import gsap from 'gsap'
console.log('GSAP loaded:', typeof gsap, gsap?.version)

const EASE = 'cubic-bezier(0.22,1,0.36,1)'

function raf2(fn) {
  requestAnimationFrame(() => requestAnimationFrame(fn))
}

export function useOnboardingAnimation() {
  const tlRef = useRef(null)

  function addBrushStrokesToTimeline(tl) {
    const dur = 0.232, gap = 0.048
    const origins = ['left center', 'right center', 'left center', 'right center', 'left center']
    origins.forEach((orig, i) => {
      gsap.set(`.ob-bs${i}`, { scaleX: 0, transformOrigin: orig })
      tl.to(`.ob-bs${i}`, { scaleX: 1, duration: dur, ease: 'power2.inOut' }, i * (dur - gap))
    })
  }

  function animateFirstLoad() {
    tlRef.current?.kill()

    const tl = gsap.timeline({ defaults: { ease: EASE } })
    tlRef.current = tl

    // brush strokes on the same timeline — label marks exact completion
    addBrushStrokesToTimeline(tl)
    const lastStrokeEnd = 2.5 * (0.232 - 0.048) + 0.232
    tl.addLabel('brushDone', lastStrokeEnd)

    // wordmark (left panel) — starts early, finishes before brush done
    gsap.set('.ob-wm-inner', { y: '105%' })
    tl.to('.ob-wm-inner', { y: '0%', duration: 0.55 }, 0.3)

    // left copy fires exactly when last stroke completes
    gsap.set('.ob-left-tag-inner', { y: '105%' })
    gsap.set('.ob-lq-inner', { y: '105%' })
    tl.to('.ob-left-tag-inner', { y: '0%', duration: 0.5 }, 'brushDone')
    tl.to('.ob-lq-inner', { y: '0%', duration: 0.65, stagger: 0.13 }, 'brushDone+=0.1')

    // right panel
    gsap.set('.ob-prog-bar', { opacity: 0, y: -20 })
    tl.to('.ob-prog-bar', { opacity: 1, y: 0, duration: 0.4 }, 'brushDone+=0.3')

    gsap.set('.ob-step-tag-inner', { y: '105%' })
    tl.to('.ob-step-tag-inner', { y: '0%', duration: 0.48 }, 'brushDone+=0.5')

    gsap.set('.ob-hl-word-inner', { y: '110%' })
    tl.to('.ob-hl-word-inner', { y: '0%', duration: 0.68, stagger: 0.1 }, 'brushDone+=0.7')

    gsap.set('.cb', { y: -16, opacity: 0 })
    tl.to('.cb', { y: 0, opacity: 1, duration: 0.52, stagger: 0.09 }, 'brushDone+=1.5')

    return tl
  }

  // ── RIGHT-PANEL CONTENT ──
  // Scoped to containerEl (the .ob-right div) so selectors only hit
  // right-panel elements. Double rAF guarantees React has painted.
  function animateRightContent(containerEl) {
    raf2(() => {
      gsap.context(() => {
        gsap.set('.ob-step-tag-inner', { y: '105%' })
        gsap.set('.ob-hl-word-inner', { y: '110%' })
        gsap.set('.cb', { y: -14, opacity: 0 })

        const tl = gsap.timeline({ defaults: { ease: EASE } })
        tl.to('.ob-step-tag-inner', { y: '0%', duration: 0.42 }, 0)
        tl.to('.ob-hl-word-inner', { y: '0%', duration: 0.6, stagger: 0.09 }, 0.1)
        tl.to('.cb', { y: 0, opacity: 1, duration: 0.48, stagger: 0.08 }, 0.55)
      }, containerEl)
    })
  }

  // ── STEP TRANSITION ──
  function transitionStep(direction, scrEl, containerEl, onMidpoint) {
    const outY = direction === 'fwd' ? -20 : 20

    gsap.to(scrEl, {
      y: outY,
      opacity: 0,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: () => {
        onMidpoint()      // setDisplayStep() → React re-renders
        raf2(() => {      // wait for paint before animating in
          gsap.set(scrEl, { y: -outY, opacity: 0 })
          gsap.to(scrEl, { y: 0, opacity: 1, duration: 0.35, ease: EASE })
          if (direction === 'fwd') animateRightContent(containerEl)
        })
      },
    })
  }

  // ── LEFT COPY — direct DOM mutation, no rAF needed ──
  function animateLeftCopy(tagEl, quoteEl, copy, buildLines) {
    gsap.to([tagEl, '.ob-lq-inner'], {
      y: '105%',
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        tagEl.textContent = copy.tag
        buildLines(copy.quote, quoteEl)
        gsap.fromTo(tagEl, { y: '105%' }, { y: '0%', duration: 0.45, ease: EASE })
        gsap.fromTo('.ob-lq-inner', { y: '105%' }, { y: '0%', duration: 0.55, ease: EASE, stagger: 0.1 })
      },
    })
  }

  function kill() {
    tlRef.current?.kill()
  }

  return { animateFirstLoad, transitionStep, animateLeftCopy, animateRightContent, kill }
}
