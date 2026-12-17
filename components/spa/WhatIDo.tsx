import { spa } from '@/data/site'

/** Heading on top, then one row of three panels with the template's dashed
 *  frame and corner marks. Static: every panel shows its full content. */
export default function WhatIDo() {
  const [heading, ...restWords] = spa.whatIDo.title.split(' ')

  return (
    <section id="what" className="whatIDO" aria-labelledby="what-title">
      <h2 id="what-title" className="what-heading">
        {heading[0]}
        <em>{heading.slice(1)}</em> {restWords[0]} <span>{restWords.slice(1).join(' ')}</span>
      </h2>
      <div className="what-row">
        {spa.whatIDo.panels.map((panel, i) => (
          <article key={panel.title} className="what-content">
            <div className="what-corner" aria-hidden />
            <span className="what-index">0{i + 1}</span>
            <h3>{panel.title}</h3>
            <h4>{panel.subtitle}</h4>
            <p>{panel.body}</p>
            <h5>Skillset &amp; tools</h5>
            <div className="what-content-flex">
              {panel.tools.map((tool) => (
                <span key={tool} className="what-tags">
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
