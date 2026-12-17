'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CustomEase } from 'gsap/CustomEase'
import { SlowMo } from 'gsap/EasePack'
import Trail from '@/components/kinetic/Trail'
import { education } from '@/data/education'
import { experiences } from '@/data/experience'
import type { ExperienceItem } from '@/types/portfolio'
import '@/components/spa/career.css'

gsap.registerPlugin(ScrollTrigger, CustomEase, SlowMo)

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
const SCALE_EASE = 'M0,0 C0.445,0 0.39,0.583 0.426,0.707 0.457,0.816 0.424,1 1,1 '
const STEP_MIN_WIDTH = 900
const RISE_EASE = 'slow(0.25,0.95,false)'
/** Pixels the title's trail layers spread apart while in motion. */
const FAN = 80
/** Viewport heights of scrolling per entry, and for the heading's exit. */
const SCROLL_PER_STEP = 1.5
const SCROLL_FOR_HEADING = 0.5

/** Sort key from the first date line, e.g. 'Mar 2026' or '2021'. */
function startKey(item: ExperienceItem): number {
  const [a = '', b = ''] = item.dateLines[0]?.split(' ') ?? []
  const month = MONTHS.indexOf(a.slice(0, 3).toLowerCase())
  const year = Number(b || a)
  return year * 12 + Math.max(0, month)
}

const newestFirst = (items: ExperienceItem[]) => [...items].sort((x, y) => startKey(y) - startKey(x))
// One step per job (NOW at the top), then education as a single side-by-side step.
const steps: ExperienceItem[][] = [...newestFirst(experiences).map((item) => [item]), newestFirst(education)]

/** The year the entry started. */
function marker(dateLines: string[]) {
  return dateLines[0]?.match(/\d{4}/)?.[0] ?? dateLines[0] ?? ''
}

/** Distance that moves an element centered in the stage fully out of it. */
const exit = (el: HTMLElement) => () => window.innerHeight * 0.5 + el.offsetHeight * 0.5

/** Append one step to the master timeline. For each card the title leads (trail
 *  fanned by a stagger) with a scale punch, the body follows a beat later as one
 *  block, both rising through the stage with the kinetic SlowMo ease. */
function addStep(tl: gsap.core.Timeline, step: HTMLElement) {
  const at = tl.duration()
  step.querySelectorAll<HTMLElement>('.career-card').forEach((card, i) => addCard(tl, card, at + i * 0.06))
}

function addCard(tl: gsap.core.Timeline, card: HTMLElement, at: number) {
  const title = card.querySelector<HTMLElement>('.career-title')!
  const layers = card.querySelectorAll('.career-title .trail-text, .career-title .trail-ghost')
  const body = card.querySelector<HTMLElement>('.career-body')!
  // The title moves as a whole (its scale would shrink a translate on the layers); the layers only fan.
  tl.fromTo(title, { y: exit(card) }, { y: () => -exit(card)(), duration: 1, ease: RISE_EASE }, at)
  tl.fromTo(layers, { y: FAN }, { y: -FAN, duration: 1, stagger: 0.02, ease: RISE_EASE }, at)
  tl.fromTo(title, { scale: 0.6 }, { scale: 1, duration: 0.6, ease: 'scaleEase' }, at + 0.2)
  tl.fromTo(body, { y: exit(card) }, { y: () => -exit(card)(), duration: 1, ease: RISE_EASE }, at + 0.08)
}

export default function Career() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const mm = gsap.matchMedia()
    // Narrow screens and reduced motion: no pinned stage, entries stack in flow (career.css).
    mm.add(`(min-width: ${STEP_MIN_WIDTH}px) and (prefers-reduced-motion: no-preference)`, () => {
      CustomEase.create('scaleEase', SCALE_EASE)
      section.classList.add('is-kinetic')
      const stage = section.querySelector<HTMLElement>('.career-stage')!
      const heading = section.querySelector<HTMLElement>('.career-heading')!
      const steps = Array.from(section.querySelectorAll<HTMLElement>('.career-step'))
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => `+=${window.innerHeight * (SCROLL_FOR_HEADING + steps.length * SCROLL_PER_STEP)}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
      // The heading sits centered on the stage and leaves upward before the first entry.
      tl.to(heading, { y: () => -exit(heading)(), duration: 0.5, ease: 'power2.in' }, 0)
      steps.forEach((step) => addStep(tl, step))
      section.classList.add('is-ready')
      return () => section.classList.remove('is-kinetic', 'is-ready')
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="career" ref={sectionRef} aria-labelledby="career-title" className="career-section">
      <div className="career-stage">
        <h2 id="career-title" className="career-heading">
          <span>
            My career <span>&amp;</span>
            <br /> experience
          </span>
        </h2>
        {steps.map((items, i) => (
          <div key={items[0].id} className="career-step" data-side={items.length > 1 ? 'both' : i % 2 === 0 ? 'left' : 'right'}>
            {items.map((item) => (
              <article key={item.id} aria-labelledby={`career-${item.id}`} className="career-card">
                <Trail as="h3" id={`career-${item.id}`} text={item.role} className="career-title" />
                <div className="career-body">
                  <p className="career-company">{item.company}</p>
                  <p className="career-dates">
                    {item.dateLines.join(' – ')}
                    {item.award && ` · ${item.award}`}
                  </p>
                  <p className="career-year" aria-hidden>
                    {marker(item.dateLines)}
                  </p>
                  {item.bullets.length > 0 && (
                    <ul className="career-desc">
                      {item.bullets.map((bullet, k) => (
                        <li key={k}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
