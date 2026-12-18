'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star } from '@/components/ui/icons'
import type { ExperienceItem } from '@/types/portfolio'

gsap.registerPlugin(ScrollTrigger)

interface CareerTimelineProps {
  items: ExperienceItem[]
  /** Heading level for each role, so the page keeps an unbroken outline. */
  headingLevel: 'h2' | 'h3'
}

/** "NOW" for an open-ended range, otherwise the year the entry started. */
function marker(dateLines: string[]) {
  if (dateLines.at(-1) === 'Present') return 'NOW'
  return dateLines[0]?.match(/\d{4}/)?.[0] ?? dateLines[0] ?? ''
}

export default function CareerTimeline({ items, headingLevel: Heading }: CareerTimelineProps) {
  const listRef = useRef<HTMLOListElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    // Reduced motion: the tween never runs, so the line keeps its CSS height of 100%.
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        lineRef.current,
        { height: 0 },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: { trigger: listRef.current, start: 'top 70%', end: 'bottom 70%', scrub: true },
        },
      )
    })
    return () => mm.revert()
  }, [])

  return (
    <ol ref={listRef} className="relative pl-7 sm:pl-10">
      {/* Faint track plus the drawn line; the dot rides the line's end. */}
      <div aria-hidden className="absolute inset-y-0 left-[3px] w-px bg-hairline" />
      <div ref={lineRef} aria-hidden className="career-line absolute top-0 left-[3px] h-full w-px bg-accent" />

      {items.map((item) => {
        const titleId = `${item.id}-title`
        return (
          <li key={item.id} aria-labelledby={titleId} className="pb-12 last:pb-0 sm:pb-16">
            <div className="flex items-start justify-between gap-4 sm:gap-8">
              <div className="min-w-0">
                <Heading id={titleId} className="text-title-2 wrap-anywhere">
                  {item.role}
                </Heading>
                <p className="mt-1 text-callout text-accent-ink">{item.company}</p>
                <p className="mt-1 text-footnote text-secondary tabular-nums">{item.dateLines.join(' – ')}</p>
                {item.award && (
                  <p className="mt-3 inline-flex max-w-full items-start gap-1.5 rounded-lg bg-fill px-2.5 py-1 text-caption font-semibold text-balance">
                    <Star className="mt-px size-3 shrink-0" />
                    {item.award}
                  </p>
                )}
              </div>
              <p aria-hidden className="shrink-0 text-title-1 text-label tabular-nums">
                {marker(item.dateLines)}
              </p>
            </div>

            {item.bullets.length > 0 && (
              <ul className="mt-5 grid gap-3 md:max-w-[62ch]">
                {item.bullets.map((bullet, i) => (
                  <li
                    key={i}
                    className="relative pl-5 text-body text-secondary wrap-anywhere before:absolute before:top-[0.68em] before:left-0.5 before:size-1.5 before:rounded-full before:bg-tertiary before:content-['']"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            )}
          </li>
        )
      })}
    </ol>
  )
}
