import type { Metadata } from 'next'
import Navigation from '../components/Navigation'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://my-profile-sandy-ten.vercel.app'),
  title: 'Contact - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
  description: 'Get in touch with MFITIMANA ELYSEPHANE, Electrical & Mechatronics Technician based in Rwanda. Available for electrical installations, automation and technical projects.',
  keywords: ['Contact', 'MFITIMANA ELYSEPHANE', 'Electrical Technician', 'Mechatronics', 'Rwanda', 'Hire Technician'],
  authors: [{ name: 'MFITIMANA ELYSEPHANE' }],
  alternates: { canonical: 'https://my-profile-sandy-ten.vercel.app/contact' },
  openGraph: {
    title: 'Contact - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Get in touch with MFITIMANA ELYSEPHANE, Electrical & Mechatronics Technician based in Rwanda.',
    url: 'https://my-profile-sandy-ten.vercel.app/contact',
    type: 'website',
    siteName: 'MFITIMANA ELYSEPHANE Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Get in touch with MFITIMANA ELYSEPHANE, Electrical & Mechatronics Technician based in Rwanda.',
  },
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-dark-900">
      <Navigation />
      <Contact />
      <Footer />
    </main>
  )
}
