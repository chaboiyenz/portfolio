'use client'

import { useEffect } from 'react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(SplitText)

const RISE = 80
const ROLE_HOLD_S = 4
const CHAR_IN = { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power3.inOut' }

/** First-load letter intro for the hero (letters rise through a blur), plus a
 *  loop that swaps the role line. Renders nothing; it animates the elements
 *  Hero marks with data-hero-*. Skipped under reduced motion, and the letter
 *  intro also skips once FirstLoadMarker has flagged the intro as played. */
export default function HeroIntro() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const title = document.querySelector<HTMLElement>('[data-hero-title]')
    const summary = document.querySelector<HTMLElement>('[data-hero-summary]')
    const roles = Array.from(document.querySelectorAll<HTMLElement>('[data-hero-role]'))
    if (!title) return

    const splits: SplitText[] = []
    const tweens: gsap.core.Animation[] = []

    if (!document.documentElement.hasAttribute('data-intro-done')) {
      // Hand the two large texts to GSAP; the CSS intro keeps the rest.
      title.classList.remove('intro')
      summary?.classList.remove('intro')
      const titleSplit = new SplitText(title, { type: 'chars', charsClass: 'inline-block' })
      splits.push(titleSplit)
      const from = { opacity: 0, y: RISE, filter: 'blur(5px)' }
      tweens.push(
        gsap.fromTo(titleSplit.chars, from, { ...CHAR_IN, stagger: 0.025, delay: 0.2 }))
      if (summary) {
        const summarySplit = new SplitText(summary, { type: 'words', wordsClass: 'inline-block' })
        splits.push(summarySplit)
        tweens.push(gsap.fromTo(summarySplit.words, from, { ...CHAR_IN, stagger: { amount: 0.4 }, delay: 0.3 }))
      }
    }

    if (roles.length > 1) {
      const roleSplits = roles.map((el) => new SplitText(el, { type: 'chars', charsClass: 'inline-block' }))
      splits.push(...roleSplits)
      gsap.set(roles, { opacity: 1 })
      roleSplits.forEach((s, i) => i > 0 && gsap.set(s.chars, { opacity: 0, y: RISE }))
      if (!document.documentElement.hasAttribute('data-intro-done')) {
        // Same rise as the name, so the two arrive together.
        tweens.push(gsap.fromTo(roleSplits[0].chars, { opacity: 0, y: RISE, filter: 'blur(5px)' }, { ...CHAR_IN, stagger: 0.025, delay: 0.2 }))
      }
      const loop = gsap.timeline({ repeat: -1, delay: ROLE_HOLD_S, repeatDelay: ROLE_HOLD_S })
      roleSplits.forEach((current, i) => {
        const next = roleSplits[(i + 1) % roleSplits.length]
        const at = i * ROLE_HOLD_S
        loop.to(current.chars, { opacity: 0, y: -RISE, duration: 0.8, ease: 'power3.inOut', stagger: 0.05 }, at)
        loop.fromTo(next.chars, { opacity: 0, y: RISE }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.inOut', stagger: 0.05 }, at + 0.15)
      })
      tweens.push(loop)
    }

    return () => {
      tweens.forEach((t) => t.kill())
      splits.forEach((s) => s.revert())
    }
  }, [])

  return null
}
