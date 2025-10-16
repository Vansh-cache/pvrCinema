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