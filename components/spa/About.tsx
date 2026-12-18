import Image from 'next/image'
import { SITE_NAME } from '@/data/site'
import { spa } from '@/data/site'

export default function About() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="about-photo">
        <Image src="/IMAGE_PORT.jpg" alt={`Portrait of ${SITE_NAME}`} width={3072} height={4096} sizes="(max-width: 1024px) 260px, 28vw" />
      </div>
      <div className="about-me">
        <h3 id="about-title">{spa.about.title}</h3>
        <p>{spa.about.body}</p>
      </div>
    </section>
  )
}
