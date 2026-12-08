import type { Metadata } from 'next'
import Navigation from '../components/Navigation'
import Services from '../components/Services'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://my-profile-sandy-ten.vercel.app'),
  title: 'Services - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
  description: 'Services offered by MFITIMANA ELYSEPHANE: Domestic & Industrial Electrical Installation, Motor Control Systems, Electrical Automation, Generator & Transformer Services, Pneumatic & Hydraulic Systems and Technical Drawings.',
  keywords: ['Services', 'Electrical Installation', 'Motor Control', 'Electrical Automation', 'PLC', 'Generators', 'Transformers', 'Pneumatic', 'Hydraulic', 'MFITIMANA ELYSEPHANE'],
  authors: [{ name: 'MFITIMANA ELYSEPHANE' }],
  alternates: { canonical: 'https://my-profile-sandy-ten.vercel.app/services' },
  openGraph: {
    title: 'Services - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Electrical installation, motor control, automation, generators, transformers and more.',
    url: 'https://my-profile-sandy-ten.vercel.app/services',
    type: 'website',
    siteName: 'MFITIMANA ELYSEPHANE Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Electrical installation, motor control, automation, generators, transformers and more.',
  },
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-dark-900">
      <Navigation />
      <Services />
      <Footer />
    </main>
  )
}
