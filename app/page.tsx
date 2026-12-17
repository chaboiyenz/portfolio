import type { Metadata } from 'next'
import SpaShell from '@/components/spa/SpaShell'
import Landing from '@/components/spa/Landing'
import About from '@/components/spa/About'
import WhatIDo from '@/components/spa/WhatIDo'
import Career from '@/components/spa/Career'
import Work from '@/components/spa/Work'
import TechStack from '@/components/spa/TechStack'
import Contact from '@/components/spa/Contact'
import { homeMetadata } from '@/lib/metadata'

export const metadata: Metadata = homeMetadata()

// One scrolling page. Section order follows the template this layout is
// based on; /work, /experience, and /contact redirect to the anchors.
export default function HomePage() {
  return (
    <SpaShell>
      <Landing />
      <About />
      <WhatIDo />
      <Career />
      <Work />
      <TechStack />
      <Contact />
    </SpaShell>
  )
}
