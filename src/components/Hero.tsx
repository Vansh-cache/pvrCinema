import { useState } from 'react'
import { motion } from 'motion/react'
import { Button } from './ui/button'
import { ArrowRight, Star, Users, Building } from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { GalleryModal } from './GalleryModal'
import { useMobile } from '../hooks/useMobile'

export function Hero() {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false)
  const isMobile = useMobile()

  return (
    <section id="home" className="min-h-screen h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1517486518908-97a5f91b325f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob21lJTIwdGhlYXRyZSUyMGNpbmVtYXxlbnwxfHx8fDE3NTg3Mjk1MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Luxury home theatre"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 pt-20 sm:pt-24 pb-8 sm:pb-12 flex items-center justify-center h-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full max-w-7xl">
          <motion.div
            initial={{ x: isMobile ? 0 : -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: isMobile ? 0.4 : 1, delay: isMobile ? 0.1 : 0.3 }}
            className="space-y-6 lg:space-y-8"
          >
            <div className="space-y-4">

              <motion.h1 
                initial={{ y: isMobile ? 10 : 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: isMobile ? 0.3 : 0.8, delay: isMobile ? 0.3 : 0.6 }}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight"
                style={{ fontFamily: 'serif' }}
              >
                <div className="whitespace-nowrap">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
                    Apna Ghar, Apna Theatre
                  </span>
                </div>
                <div className="text-yellow-400 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl mt-2">
                  Full Paisa Vasool Experience!
                </div>
              </motion.h1>

              <motion.p 
                initial={{ y: isMobile ? 10 : 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: isMobile ? 0.3 : 0.8, delay: isMobile ? 0.4 : 0.8 }}
                className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-xl"
              >
                <span className="text-yellow-400 font-semibold">✨ PVR ki premium quality</span> aapke ghar mein! 
                Experience blockbuster entertainment in your office, hotel, or home with complete customization and lifetime memories.
              </motion.p>
            </div>

            <motion.div
              initial={{ y: isMobile ? 10 : 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: isMobile ? 0.3 : 0.8, delay: isMobile ? 0.5 : 1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button className="bg-red-600 hover:bg-red-700 text-white px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg group">
                Book Your Apna Show
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                onClick={() => setIsGalleryOpen(true)}
                variant="outline" 
                className="border-white text-black bg-white hover:bg-gray-100 hover:text-red-600 px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg"
              >
                View Gallery
              </Button>
            </motion.div>

            <motion.div
              initial={{ y: isMobile ? 10 : 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: isMobile ? 0.3 : 0.8, delay: isMobile ? 0.6 : 1.2 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 pt-4 pb-4"
            >
              <div className="flex items-center gap-2 text-white bg-black/30 rounded-full px-4 py-2 backdrop-blur-sm border border-white/10">
                <Users className="w-5 h-5 text-red-500" />
                <span className="text-sm font-medium">500+ Happy Clients</span>
              </div>
              <div className="flex items-center gap-2 text-white bg-black/30 rounded-full px-4 py-2 backdrop-blur-sm border border-white/10">
                <Building className="w-5 h-5 text-red-500" />
                <span className="text-sm font-medium">100+ Installations</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ x: isMobile ? 0 : 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: isMobile ? 0.4 : 1, delay: isMobile ? 0.3 : 0.5 }}
            className="hidden lg:block"
          >
            <div className="relative space-y-6">
              <motion.div
                animate={isMobile ? {} : { y: [-10, 10, -10] }}
                transition={isMobile ? {} : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20"
              >
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-red-600/20 p-4 rounded-xl text-center">
                    <h3 className="text-2xl font-bold text-white">24/7</h3>
                    <p className="text-red-300 text-sm">Support</p>
                  </div>
                  <div className="bg-orange-600/20 p-4 rounded-xl text-center">
                    <h3 className="text-2xl font-bold text-white">4K</h3>
                    <p className="text-orange-300 text-sm">Quality</p>
                  </div>
                  <div className="bg-green-600/20 p-4 rounded-xl text-center">
                    <h3 className="text-2xl font-bold text-white">100%</h3>
                    <p className="text-green-300 text-sm">Custom</p>
                  </div>
                  <div className="bg-blue-600/20 p-4 rounded-xl text-center">
                    <h3 className="text-2xl font-bold text-white">15+</h3>
                    <p className="text-blue-300 text-sm">Years</p>
                  </div>
                </div>
              </motion.div>
              
              {/* PVR Badge moved below the stats box */}
              <motion.div
                initial={{ scale: isMobile ? 1 : 0, opacity: isMobile ? 0 : 1 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: isMobile ? 0.2 : 0.5, delay: isMobile ? 0.4 : 0.7 }}
                className="flex justify-center"
              >
                <div className="inline-flex items-center px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-full text-red-400">
                  <Star className="w-4 h-4 mr-2 fill-current" />
                  <span className="text-xs sm:text-sm">PVR's Premium Virtual Theatre Experience</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements - Hidden on mobile for performance */}
      {!isMobile && (
        <>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 right-1/4 w-16 h-16 bg-red-500/10 rounded-full blur-xl"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-orange-500/10 rounded-full blur-xl"
          />
        </>
      )}

      {/* Gallery Modal */}
      <GalleryModal isOpen={isGalleryOpen} onClose={() => setIsGalleryOpen(false)} />
    </section>
  )
}