import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import FirstLoadMarker from '@/components/motion/FirstLoadMarker'
import { a11y } from '@/data/site'
import { rootMetadata } from '@/lib/metadata'
import './globals.css'

// Poppins is static, so each weight the site uses is listed.
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-sans-src',
})

// Site-wide defaults (metadataBase, title template, Open Graph, Twitter).
// Each route overrides title, description, canonical, and OG URL.
export const metadata: Metadata = rootMetadata

export const viewport: Viewport = {
  // Paint edge to edge under the notch / home indicator; the header, gutters,
  // footer, and menu panel pad their content back out with env(safe-area-*).
  viewportFit: 'cover',
  // Android Chrome: the on-screen keyboard resizes the layout viewport, as on iOS.
  interactiveWidget: 'resizes-content',
  colorScheme: 'dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#070b14' },
    { media: '(prefers-color-scheme: dark)', color: '#070b14' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <a
          href="#main"
          className="sr-only z-100 rounded-full bg-surface px-4 py-2 text-callout font-medium shadow-float focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {a11y.skipToContent}
        </a>
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <FirstLoadMarker />
      </body>
    </html>
  )
}
