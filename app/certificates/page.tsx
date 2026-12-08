import type { Metadata } from 'next'
import Navigation from '../components/Navigation'
import Certificates from '../components/Certificates'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://my-profile-sandy-ten.vercel.app'),
  title: 'Certificates - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
  description: 'Professional credentials of MFITIMANA ELYSEPHANE, including the EF English Proficiency Certificate (Level 7 - Intermediate) and the Advanced Diploma in Mechatronics Technology from RP Tumba.',
  keywords: ['Certificates', 'EF Education First', 'English Proficiency', 'Mechatronics Technology', 'RP Tumba', 'MFITIMANA ELYSEPHANE'],
  authors: [{ name: 'MFITIMANA ELYSEPHANE' }],
  alternates: { canonical: 'https://my-profile-sandy-ten.vercel.app/certificates' },
  openGraph: {
    title: 'Certificates - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Professional credentials including the EF English Proficiency Certificate and the Advanced Diploma in Mechatronics Technology.',
    url: 'https://my-profile-sandy-ten.vercel.app/certificates',
    type: 'website',
    siteName: 'MFITIMANA ELYSEPHANE Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Certificates - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Professional credentials including the EF English Proficiency Certificate and the Advanced Diploma in Mechatronics Technology.',
  },
}

export default function CertificatesPage() {
  return (
    <main className="min-h-screen bg-dark-900">
      <Navigation />
      <Certificates />
      <Footer />
    </main>
  )
}
