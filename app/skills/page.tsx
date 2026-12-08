import type { Metadata } from 'next'
import Navigation from '../components/Navigation'
import Skills from '../components/Skills'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://my-profile-sandy-ten.vercel.app'),
  title: 'Skills - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
  description: 'Technical skills of MFITIMANA ELYSEPHANE: Electrical Installation, Motor Control (Star-Delta, DOL), PLC & TIA Portal, Generators, Transformers, Pneumatic & Hydraulic Systems, FluidSIM, MATLAB, SOLIDWORKS.',
  keywords: ['Skills', 'Electrical Installation', 'Motor Control', 'Star-Delta', 'PLC', 'TIA Portal', 'Generators', 'Transformers', 'Pneumatics', 'Hydraulics', 'FluidSIM', 'SOLIDWORKS', 'MFITIMANA ELYSEPHANE'],
  authors: [{ name: 'MFITIMANA ELYSEPHANE' }],
  alternates: { canonical: 'https://my-profile-sandy-ten.vercel.app/skills' },
  openGraph: {
    title: 'Skills - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Technical skills: Electrical Installation, Motor Control, PLC Automation, Generators, Transformers and more.',
    url: 'https://my-profile-sandy-ten.vercel.app/skills',
    type: 'website',
    siteName: 'MFITIMANA ELYSEPHANE Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Skills - MFITIMANA ELYSEPHANE | Electrical & Mechatronics Technician',
    description: 'Technical skills: Electrical Installation, Motor Control, PLC Automation, Generators, Transformers and more.',
  },
}

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-dark-900">
      <Navigation />
      <Skills />
      <Footer />
    </main>
  )
}
