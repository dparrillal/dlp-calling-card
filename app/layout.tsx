import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter_Tight, Michroma } from 'next/font/google'
import './globals.css'

const exo = Inter_Tight({ subsets: ['latin'], variable: '--font-exo' })
const michroma = Michroma({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-michroma',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://dlp-calling-card.vercel.app'),
  title: 'Davian L. Parrilla — Calling Card',
  description:
    'Meet Davian L. Parrilla, a Marine Corps veteran with banking experience and a cloud computing student pursuing a career in IT.',
  openGraph: {
    title: 'Davian L. Parrilla — Calling Card',
    description:
      'Meet Davian L. Parrilla, a Marine Corps veteran with banking experience and a cloud computing student pursuing a career in IT.',
    type: 'website',
    images: [
      {
        url: '/site_preview.jpeg',
        width: 1200,
        height: 630,
        alt: 'Davian L. Parrilla — Calling Card',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Davian L. Parrilla — Calling Card',
    description:
      'Meet Davian L. Parrilla, a Marine Corps veteran with banking experience and a cloud computing student pursuing a career in IT.',
    images: ['/site_preview.jpeg'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0f1214',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${exo.variable} ${michroma.variable} bg-background`}
    >
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
