import { Cloud, Code2, Database, Layers, Plug, Sparkles, Wrench, type LucideIcon } from 'lucide-react'
import { skillCategories } from '@/data/skills'

import '@/app/spa-sections.css'

interface Tile { name: string; category: string }

/** Every skill in category order, so related ones stay next to each other. */
const TILES: Tile[] = skillCategories.flatMap((c) => c.skills.map((s) => ({ name: s.name, category: c.title })))

/** Splits tiles into rows of W, W-2, W-4 ... with the smallest W that holds them all. */
function pyramidRows(tiles: Tile[]): Tile[][] {
  let top = 2
  while (sumDown(top) < tiles.length) top += 2
  const rows: Tile[][] = []
  for (let w = top, i = 0; i < tiles.length; w -= 2) {
    rows.push(tiles.slice(i, i + w))
    i += w
  }
  return rows
}
const sumDown = (w: number): number => (w <= 0 ? 0 : w + sumDown(w - 2))
const PYRAMID_ROWS = pyramidRows(TILES)

// Same category → icon map as components/home/TechStack.tsx; the fallback for
// skills without a brand icon.
const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'Programming Languages': Code2,
  'Frameworks & Environments': Layers,
  'Backend & Data': Database,
  'Cloud & Platforms': Cloud,
  'AI & Integrations': Sparkles,
  'APIs & Services': Plug,
  Tools: Wrench,
}

// Simple Icons slugs, keyed by the skill name in data/skills.ts.
const BRAND_SLUGS: Record<string, string> = {
  TypeScript: 'typescript',
  JavaScript: 'javascript',
  Python: 'python',
  PHP: 'php',
  'HTML/CSS': 'html5',
  React: 'react',
  'Next.js': 'nextdotjs',
  'Node.js': 'nodedotjs',
  Fastify: 'fastify',
  Django: 'django',
  'Tailwind CSS': 'tailwindcss',
  Vite: 'vite',
  Prisma: 'prisma',
  Zod: 'zod',
  PostgreSQL: 'postgresql',
  MySQL: 'mysql',
  SQLite: 'sqlite',
  'Google Cloud': 'googlecloud',
  Terraform: 'terraform',
  Firebase: 'firebase',
  Vercel: 'vercel',
  'Google Gemini': 'googlegemini',
  'Hugging Face': 'huggingface',
  Mapbox: 'mapbox',
  Git: 'git',
  GitHub: 'github',
  pnpm: 'pnpm',
  Turborepo: 'turborepo',
}

// Icons are tinted to the palette's light accent; the CDN takes a hex, not a CSS variable.
const ICON_TINT = '5ea2ff'

export default function TechStack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="techstack-section">
      <div aria-hidden className="techstack-glow" />
      <div className="techstack-content">
        <h2 id="stack-title">Tech Stack</h2>
        <ul className="techstack-pyramid">
          {PYRAMID_ROWS.map((row, r) => {
            return (
              <li key={r}>
                <ul className="techstack-row">
                  {row.map((skill) => {
                    const Icon = CATEGORY_ICONS[skill.category]
                    const slug = BRAND_SLUGS[skill.name]
                    return (
                      <li key={skill.name} className="techstack-item">
                        {slug ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={`https://cdn.simpleicons.org/${slug}/${ICON_TINT}`}
                            alt=""
                            width={30}
                            height={30}
                            loading="lazy"
                          />
                        ) : (
                          Icon && <Icon aria-hidden />
                        )}
                        <span>{skill.name}</span>
                      </li>
                    )
                  })}
                </ul>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
