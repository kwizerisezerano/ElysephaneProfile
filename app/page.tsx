import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Certificates from './components/Certificates'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen relative z-[1]">
      <Navigation />
      <Hero />
      <About />
      <Certificates />
      <Footer />
    </main>
  )
}
