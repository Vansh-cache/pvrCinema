import { useEffect } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import Services from './components/Services'
import SpaceDesigner from './components/SpaceDesigner'
import Process from './components/Process'
import Gallery from './components/Gallery'
import TrustedBrands from './components/TrustedBrands'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    // Load Botpress webchat inject script first
    const script1 = document.createElement('script')
    script1.src = 'https://cdn.botpress.cloud/webchat/v3.3/inject.js'
    script1.async = true
    
    // Add error handling
    script1.onerror = () => {
      console.error('Failed to load Botpress webchat script')
    }

    // Load configuration script after inject script loads
    script1.onload = () => {
      const script2 = document.createElement('script')
      script2.src = 'https://files.bpcontent.cloud/2025/10/16/09/20251016092809-4EZ5R2NT.js'
      script2.defer = true
      
      script2.onerror = () => {
        console.error('Failed to load Botpress configuration script')
      }
      
      document.body.appendChild(script2)
    }

    document.body.appendChild(script1)

    // Cleanup function
    return () => {
      const scripts = document.querySelectorAll('script[src*="botpress"], script[src*="bpcontent"]')
      scripts.forEach(script => {
        if (document.body.contains(script)) {
          document.body.removeChild(script)
        }
      })
    }
  }, [])

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      {/* Absolute positioned navbar */}
      <Header />
      
      {/* Main content starting from hero */}
      <main className="overflow-x-hidden scroll-smooth">
        <Hero />
        <About />
        <Features />
        <Services />
        <SpaceDesigner />
        <Process />
        <Gallery />
        <TrustedBrands />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}