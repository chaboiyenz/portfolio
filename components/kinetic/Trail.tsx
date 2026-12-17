import type { ElementType } from 'react'
import '@/components/kinetic/trail.css'

interface TrailProps {
  as?: ElementType
  text: string
  id?: string
  className?: string
  /** Number of colored copies behind the text; trail.css colors up to 3. */
  layers?: 1 | 2 | 3
}

/** Text with colored copies stacked behind it. At rest the copies sit under
 *  the text; a tween translating `.trail-ghost` down fans them into a trail. */
export default function Trail({ as: Tag = 'span', text, id, className = '', layers = 3 }: TrailProps) {
  return (
    <Tag id={id} className={`trail ${className}`}>
      <span className="trail-text">{text}</span>
      <span className="trail-ghosts" aria-hidden>
        {Array.from({ length: layers }, (_, k) => (
          <span key={k} className="trail-ghost">
            {text}
          </span>
        ))}
      </span>
    </Tag>
  )
}
