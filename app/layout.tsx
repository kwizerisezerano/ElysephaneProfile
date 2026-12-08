import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from './components/ThemeProvider'
import { LanguageProvider } from './components/LanguageProvider'
import { Analytics } from '@vercel/analytics/react'
import Script from 'next/script'
import VisitorTracker from './components/VisitorTracker'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://my-profile-sandy-ten.vercel.app'),
  title: {
    default: 'MFITIMANA ELYSEPHANE - Electrical & Mechatronics Technician',
    template: '%s | MFITIMANA ELYSEPHANE',
  },
  description: 'Electrical & Mechatronics Technician with an Advanced Diploma in Mechatronics Technology. Expertise in electrical installation, motor control, automation, generators and transformers. Based in Rwanda.',
  keywords: ['Electrical Technician', 'Mechatronics', 'Motor Control', 'PLC', 'TIA Portal', 'Electrical Installation', 'Generators', 'Transformers', 'Rwanda'],
  authors: [{ name: 'MFITIMANA ELYSEPHANE', url: 'https://my-profile-sandy-ten.vercel.app' }],
  creator: 'MFITIMANA ELYSEPHANE',
  alternates: { canonical: 'https://my-profile-sandy-ten.vercel.app' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  verification: { google: 'llu6iSyV2t715GLUL3_rV1ayr36rSdua8_v0Um_eMsI' },
  openGraph: {
    title: 'MFITIMANA ELYSEPHANE - Electrical & Mechatronics Technician',
    description: 'Electrical & Mechatronics Technician specializing in electrical installation, motor control, automation and power systems.',
    url: 'https://my-profile-sandy-ten.vercel.app',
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
    <html lang="en" className="scroll-smooth dark">
      <body className={inter.className}>
        <LanguageProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </LanguageProvider>
        <Analytics />
        <VisitorTracker />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-50FSR30CCY"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-50FSR30CCY');
          `}
        </Script>
      </body>
    </html>
  )
}
