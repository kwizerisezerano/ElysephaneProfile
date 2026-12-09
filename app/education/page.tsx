import type { Metadata } from 'next'
import Navigation from '../components/Navigation'
import Education from '../components/Education'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://elysephane-profile.vercel.app'),
  title: 'Education - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
  description: 'Academic background of MFITIMANA ELYSEPHANE: Advanced Diploma in Mechatronics Technology (RP Tumba, Second Upper Class) and Diploma A2 in Industrial Electricity (MIBILIZI Sainte Augustin TSS, Grade A), plus diplomas and transcript documents.',
  keywords: ['Education', 'Mechatronics Technology', 'RP Tumba', 'Industrial Electricity', 'MIBILIZI Sainte Augustin TSS', 'Diploma', 'Transcript', 'MFITIMANA ELYSEPHANE'],
  authors: [{ name: 'MFITIMANA ELYSEPHANE' }],
  alternates: { canonical: 'https://elysephane-profile.vercel.app/education' },
  openGraph: {
    title: 'Education - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Academic qualifications: Advanced Diploma in Mechatronics Technology, Diploma A2 in Industrial Electricity, and diplomas.',
    url: 'https://elysephane-profile.vercel.app/education',
    type: 'website',
    siteName: 'MFITIMANA ELYSEPHANE Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Education - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Academic qualifications: Advanced Diploma in Mechatronics Technology and Diploma A2 in Industrial Electricity.',
  },
}

export default function EducationPage() {
  return (
    <main className="min-h-screen relative z-[1]">
      <Navigation />
      <Education />
      <Footer />
    </main>
  )
}
