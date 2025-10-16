import { motion } from 'motion/react'
import { Button } from './ui/button'
import { Play, Shield, Clock, Award, CheckCircle } from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { FadeIn } from './SimpleAnimations'
import { useMobile } from '../hooks/useMobile'

export default function About() {
  const isMobile = useMobile()
  
  const features = [
    "Premium PVR cinema-grade equipment",
    "Custom space design and acoustics",
    "Professional installation and setup",
    "24/7 technical support and maintenance",
    "Content management and streaming solutions",
    "Flexible seating configurations"
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ x: isMobile ? 0 : -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: isMobile ? 0.4 : 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ scale: isMobile ? 1 : 0, opacity: isMobile ? 0 : 1 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: isMobile ? 0.2 : 0.5, delay: isMobile ? 0.1 : 0.2 }}
                viewport={{ once: true }}
                className="inline-flex items-center px-4 py-2 bg-red-50 border border-red-200 rounded-full text-red-600"
              >
                <Play className="w-4 h-4 mr-2 fill-current" />
                <span className="text-sm">About PVR Virtual</span>
              </motion.div>

              <motion.h2 
                initial={{ y: isMobile ? 10 : 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: isMobile ? 0.3 : 0.8, delay: isMobile ? 0.2 : 0.3 }}
                viewport={{ once: true }}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900"
              >
                Transforming Spaces into 
                <span className="text-red-600"> Premium Theatres</span>
              </motion.h2>

              <motion.p 
                initial={{ y: isMobile ? 10 : 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: isMobile ? 0.3 : 0.8, delay: isMobile ? 0.3 : 0.4 }}
                viewport={{ once: true }}
                className="text-base sm:text-lg text-gray-600 leading-relaxed"
              >
                PVR Virtual brings the authentic cinema experience to your private spaces. Whether it's your office boardroom, hotel suite, or family room, we create immersive entertainment environments that rival our world-class theatres.
              </motion.p>
            </div>

            <motion.div
              initial={{ y: isMobile ? 10 : 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: isMobile ? 0.3 : 0.8, delay: isMobile ? 0.4 : 0.5 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ x: isMobile ? 0 : -30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ 
                    duration: isMobile ? 0.2 : 0.5, 
                    delay: isMobile ? 0.5 + index * 0.05 : 0.6 + index * 0.1 
                  }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3"
                >
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ y: isMobile ? 10 : 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: isMobile ? 0.3 : 0.8, delay: isMobile ? 0.8 : 1 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 pt-4"
            >
              <Button className="bg-red-600 hover:bg-red-700">
                Learn More
              </Button>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-gray-600">Warranty</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-600">Fast Setup</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-600" />
                  <span className="text-sm text-gray-600">Premium</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ x: isMobile ? 0 : 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: isMobile ? 0.4 : 0.8, delay: isMobile ? 0.1 : 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1485700330317-57a99a571ecb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjB0aGVhdHJlJTIwc2VhdHN8ZW58MXx8fHwxNzU4NzI5NTM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Cinema theatre seats"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              
              {/* Floating Stats Card */}
              <motion.div
                initial={{ scale: isMobile ? 1 : 0, rotate: isMobile ? 0 : -10, opacity: isMobile ? 0 : 1 }}
                whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: isMobile ? 0.3 : 0.8, delay: isMobile ? 0.4 : 0.6 }}
                viewport={{ once: true }}
                className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-white/95 backdrop-blur-sm p-4 sm:p-6 rounded-xl shadow-lg"
              >
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <h4 className="text-2xl font-bold text-red-600">15+</h4>
                    <p className="text-sm text-gray-600">Years Experience</p>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-orange-600">500+</h4>
                    <p className="text-sm text-gray-600">Projects Done</p>
                  </div>
                </div>
              </motion.div>

              {/* Play Button Overlay */}
              <motion.button
                initial={{ scale: isMobile ? 1 : 0, opacity: isMobile ? 0 : 1 }}
                whileInView={{ scale: 1, opacity: 1 }}
                whileHover={isMobile ? {} : { scale: 1.1 }}
                whileTap={isMobile ? {} : { scale: 0.95 }}
                transition={{ duration: isMobile ? 0.2 : 0.3 }}
                viewport={{ once: true }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-red-600/90 hover:bg-red-600 rounded-full flex items-center justify-center shadow-2xl"
              >
                <Play className="w-6 h-6 text-white fill-current ml-1" />
              </motion.button>
            </div>

            {/* Decorative Elements - Hidden on mobile for performance */}
            {!isMobile && (
              <>
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-full opacity-20 blur-xl"
                />
                <motion.div
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20 blur-xl"
                />
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}