import HeroIntro from '@/components/home/HeroIntro'
import { PrimaryAction, TextAction } from '@/components/ui/actions'
import { SITE_NAME, hero, spa } from '@/data/site'

/** Centered landing: greeting, name, looping role, one-line summary, actions.
 *  HeroIntro animates the data-hero-* marks. */
export default function Landing() {
  return (
    <section id="top" className="landing-section" aria-label="Introduction">
      <div className="landing-glow" aria-hidden />
      <div className="landing-intro">
        <h2>{spa.greeting}</h2>
        <h1 data-hero-title>{SITE_NAME.toUpperCase()}</h1>
      </div>
      <div className="landing-info">
        <h2 aria-live="off">
          {spa.roles.map((role, i) => (
            <span key={role} className="landing-role" data-hero-role aria-hidden={i > 0 || undefined}>
              {role}
            </span>
          ))}
        </h2>
      </div>
      <p className="landing-summary" data-hero-summary>
        {hero.summary}
      </p>
      <div className="landing-actions">
        <PrimaryAction href="#work">{hero.primaryCta}</PrimaryAction>
        <TextAction href="#contact">{hero.secondaryCta}</TextAction>
      </div>
      <HeroIntro />
    </section>
  )
}
