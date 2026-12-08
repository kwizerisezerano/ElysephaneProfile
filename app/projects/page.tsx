import type { Metadata } from 'next'
import Navigation from '../components/Navigation'
import Projects from '../components/Projects'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://my-profile-sandy-ten.vercel.app'),
  title: 'Projects - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
  description: 'Featured projects by MFITIMANA ELYSEPHANE: ADEPR Gihundwe Church domestic electrical installation and a two-family housing unit in Kanzenze, Bugesera.',
  keywords: ['Projects', 'ADEPR Gihundwe', 'Kanzenze', 'Bugesera', 'Electrical Installation', 'MFITIMANA ELYSEPHANE'],
  authors: [{ name: 'MFITIMANA ELYSEPHANE' }],
  alternates: { canonical: 'https://my-profile-sandy-ten.vercel.app/projects' },
  openGraph: {
    title: 'Projects - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Featured projects: ADEPR Gihundwe Church and Kanzenze housing unit, Bugesera.',
    url: 'https://my-profile-sandy-ten.vercel.app/projects',
    type: 'website',
    siteName: 'MFITIMANA ELYSEPHANE Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Featured projects: ADEPR Gihundwe Church and Kanzenze housing unit, Bugesera.',
  },
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-dark-900">
      <Navigation />
      <Projects />
      <Footer />
    </main>
  )
}
