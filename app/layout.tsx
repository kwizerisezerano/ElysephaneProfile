import type { Metadata, Viewport } from 'next'
import { Inter, Oswald, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from './components/ThemeProvider'
import { LanguageProvider } from './components/LanguageProvider'
import { Analytics } from '@vercel/analytics/react'
import VisitorTracker from './components/VisitorTracker'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const oswald = Oswald({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-oswald', display: 'swap' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex-mono', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://elysephane-profile.vercel.app'),
  title: {
    default: 'MFITIMANA ELYSEPHANE - Electrical & Mechatronics Technician',
    template: '%s | MFITIMANA ELYSEPHANE',
  },
  description: 'Electrical & Mechatronics Technician with an Advanced Diploma in Mechatronics Technology. Expertise in electrical installation, motor control, automation, generators and transformers. Based in Rwanda.',
  keywords: ['Electrical Technician', 'Mechatronics', 'Motor Control', 'PLC', 'TIA Portal', 'Electrical Installation', 'Generators', 'Transformers', 'Rwanda'],
  authors: [{ name: 'MFITIMANA ELYSEPHANE', url: 'https://elysephane-profile.vercel.app' }],
  creator: 'MFITIMANA ELYSEPHANE',
  alternates: { canonical: 'https://elysephane-profile.vercel.app' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: 'MFITIMANA ELYSEPHANE - Electrical & Mechatronics Technician',
    description: 'Electrical & Mechatronics Technician specializing in electrical installation, motor control, automation and power systems.',
    url: 'https://elysephane-profile.vercel.app',
    siteName: 'MFITIMANA ELYSEPHANE Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MFITIMANA ELYSEPHANE - Electrical & Mechatronics Technician',
    description: 'Electrical & Mechatronics Technician specializing in electrical installation, motor control, automation and power systems.',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`scroll-smooth dark ${oswald.variable} ${plexMono.variable} ${inter.variable}`}>
      <body className={`${inter.className} font-sans`}>
        <LanguageProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </LanguageProvider>
        <Analytics />
        <VisitorTracker />
      </body>
    </html>
  )
}
