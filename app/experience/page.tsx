import type { Metadata } from 'next'
import Navigation from '../components/Navigation'
import Experience from '../components/Experience'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://my-profile-sandy-ten.vercel.app'),
  title: 'Experience - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
  description: 'Professional experience of MFITIMANA ELYSEPHANE: Electrical Technician (2018-2023), Teacher of Electrical & Mechatronics (2024-2025). Advanced Diploma in Mechatronics Technology from RP Tumba.',
  keywords: ['Experience', 'Electrical Technician', 'Mechatronics', 'Teacher', 'RP Tumba', 'Motor Control', 'Automation', 'MFITIMANA ELYSEPHANE'],
  authors: [{ name: 'MFITIMANA ELYSEPHANE' }],
  alternates: { canonical: 'https://my-profile-sandy-ten.vercel.app/experience' },
  openGraph: {
    title: 'Experience - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Electrical Technician, Teacher of Electrical & Mechatronics, RP Tumba graduate.',
    url: 'https://my-profile-sandy-ten.vercel.app/experience',
    type: 'website',
    siteName: 'MFITIMANA ELYSEPHANE Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Experience - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Electrical Technician, Teacher of Electrical & Mechatronics, RP Tumba graduate.',
  },
}

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-dark-900">
      <Navigation />
      <Experience />
      <Footer />
    </main>
  )
}
