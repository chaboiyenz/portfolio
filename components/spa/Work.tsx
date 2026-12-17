'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from '@/components/ui/icons'
import { projects } from '@/data/projects'
import { spa } from '@/data/site'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MOBILE_MAX = 768

/** Pinned section whose row of project cards scrolls horizontally with the
 *  page on desktop; a plain vertical list under 768px. */
export default function Work() {
  const sectionRef = useRef<HTMLElement>(null)
  const flexRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const flex = flexRef.current
    if (!section || !flex) return
    const mm = gsap.matchMedia()
    mm.add(`(min-width: ${MOBILE_MAX + 1}px) and (prefers-reduced-motion: no-preference)`, () => {
      // Sum the cards; the full-bleed hairline pseudo-elements would inflate scrollWidth.
      const distance = () => {
        const cards = Array.from(flex.children) as HTMLElement[]
        const width = cards.reduce((sum, c) => sum + c.offsetWidth, 0)
        return Math.max(0, width - section.clientWidth + 160)
      }
      gsap.to(flex, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${distance()}`, scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="work" ref={sectionRef} className="work-section" aria-labelledby="work-title">
      <div className="work-container section-container">
        <h2 id="work-title">
          {spa.work.title} <span>{spa.work.accent}</span>
        </h2>
        <div ref={flexRef} className="work-flex">
          {projects.map((project) => (
            <article key={project.number} className={project.image ? 'work-box' : 'work-box work-box-text'}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.number}</h3>
                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.tags.join(', ')}</p>
                  </div>
                </div>
                <h4>{spa.work.toolsLabel}</h4>
                <p>{project.description}</p>
              </div>
              {project.image && (
                <div className="work-image">
                  {project.href ? (
                    <a className="work-image-in" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} (opens in a new tab)`}>
                      <Image src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} sizes="(max-width: 768px) 100vw, 440px" />
                      <span className="work-link" aria-hidden>
                        <ArrowUpRight className="size-6" />
                      </span>
                    </a>
                  ) : (
                    <div className="work-image-in">
                      <Image src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} sizes="(max-width: 768px) 100vw, 440px" />
                    </div>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
