'use client'

import { useEffect, type ReactNode } from 'react'
import { FileText } from 'lucide-react'
import { GitHubMark, LinkedInMark } from '@/components/ui/icons'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { contactLinks } from '@/data/contact'
import { SITE_NAME, spa } from '@/data/site'
import '@/app/spa.css'

gsap.registerPlugin(ScrollTrigger)

const SOCIAL_ICONS = { GitHub: GitHubMark, LinkedIn: LinkedInMark } as const

/** Fixed chrome of the single page (header, glow orbs, social rail, resume)
 *  plus Lenis smooth scrolling wired into ScrollTrigger for every section. */
export default function SpaShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.4, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!a) return
      const target = document.querySelector<HTMLElement>(a.getAttribute('href') ?? '')
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target, { duration: 1.5 })
    }
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="spa">
      <header className="spa-header">
        <a href="#top" className="spa-title">
          {SITE_NAME}
        </a>
        <nav aria-label="Primary">
          <ul>
            {spa.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover-link">
                  <span className="hover-in">
                    <span>{item.label}</span>
                    <span aria-hidden>{item.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <div className="spa-nav-fade" aria-hidden />
      <div className="spa-orb spa-orb-1" aria-hidden />
      <div className="spa-orb spa-orb-2" aria-hidden />

      {children}

      <div className="spa-icons">
        <ul className="spa-social" aria-label="Social">
          {contactLinks
            .filter((l) => l.label in SOCIAL_ICONS)
            .map((l) => {
              const Icon = SOCIAL_ICONS[l.label as keyof typeof SOCIAL_ICONS]
              return (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label}>
                    <Icon className="size-[22px]" />
                  </a>
                </li>
              )
            })}
        </ul>
        <a className="spa-resume" href={spa.resume.href} target="_blank" rel="noopener noreferrer">
          <span className="hover-link">
            <span className="hover-in">
              <span>{spa.resume.label}</span>
              <span aria-hidden>{spa.resume.label}</span>
            </span>
          </span>
          <FileText size={18} aria-hidden />
        </a>
      </div>
    </div>
  )
}
