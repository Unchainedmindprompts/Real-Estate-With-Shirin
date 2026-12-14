import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans, Great_Vibes } from 'next/font/google'
import { BASE_URL } from '@/lib/business'
import { riverfrontCard, shareImage } from '@/lib/hero-share'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import WebMcpBridge from '@/components/WebMcpBridge'

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cormorant-garamond',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-dm-sans-var',
})

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
  variable: '--font-great-vibes-var',
  preload: false,
})

export const metadata: Metadata = {
  openGraph: { images: [shareImage(riverfrontCard)] },
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Shirin Abplanalp | North Idaho REALTOR® | BHHS Jacklin',
    template: '%s',
  },
  description:
    'Shirin Abplanalp is a licensed North Idaho REALTOR® with BHHS Jacklin Real Estate, helping buyers, sellers, and relocating families across North Idaho.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${dmSans.variable} ${greatVibes.variable}`}
    >
      <body className="min-h-full flex flex-col">
        <WebMcpBridge />
        <Navigation />
        <main id="main-content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
