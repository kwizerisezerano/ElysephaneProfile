import type { Metadata } from 'next'
import Navigation from '../components/Navigation'
import About from '../components/About'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://my-profile-sandy-ten.vercel.app'),
  title: 'About - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
  description: 'Learn about MFITIMANA ELYSEPHANE, an Electrical & Mechatronics Technician with an Advanced Diploma in Mechatronics Technology from RP Tumba.',
  keywords: ['About', 'MFITIMANA ELYSEPHANE', 'Electrical Technician', 'Mechatronics', 'Motor Control', 'Automation', 'RP Tumba', 'Rwanda'],
  authors: [{ name: 'MFITIMANA ELYSEPHANE' }],
  alternates: { canonical: 'https://my-profile-sandy-ten.vercel.app/about' },
  openGraph: {
    title: 'About - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Learn about MFITIMANA ELYSEPHANE, an Electrical & Mechatronics Technician.',
    url: 'https://my-profile-sandy-ten.vercel.app/about',
    type: 'profile',
    siteName: 'MFITIMANA ELYSEPHANE Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Learn about MFITIMANA ELYSEPHANE, an Electrical & Mechatronics Technician.',
  },
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-dark-900">
      <Navigation />
      <About />
      <Footer />
    </main>
  )
}
