import { spa } from '@/data/site'

export default function About() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="about-me">
        <h3 id="about-title">{spa.about.title}</h3>
        <p>{spa.about.body}</p>
      </div>
    </section>
  )
}
