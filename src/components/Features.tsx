import { motion } from 'motion/react'
import { Shield, Zap, Users, Award, Clock, Headphones, Monitor } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { FadeIn } from './SimpleAnimations'
import { useMobile } from '../hooks/useMobile'
import { ImageWithFallback } from './figma/ImageWithFallback'

export default function Features() {
  const features = [
    {
      icon: <Monitor className="w-8 h-8 text-red-600" />,
      title: "Jhakaas Screen 📺",
      description: "Ultra-HD 4K projectors and LED displays with vibrant colors that make every scene come alive like magic.",
      stats: "4K Ultra HD"
    },
    {
      icon: <Headphones className="w-8 h-8 text-red-600" />,
      title: "Dhamakedaar Sound 🔊",
      description: "Experience cinema-grade Dolby Atmos and surround sound that delivers thunderous bass and crystal-clear dialogue.",
      stats: "7.1 surround"
    },
    {
      icon: <Shield className="w-8 h-8 text-red-600" />,
      title: "Premium Quality Guarantee",
      description: "We use only top-tier equipment from leading brands like Sony, JBL, and Epson to ensure cinema-grade experience.",
      stats: "99.9% uptime"
    },
    {
      icon: <Zap className="w-8 h-8 text-red-600" />,
      title: "Rapid Installation",
      description: "Our expert technicians can transform your space into a premium cinema in as little as 15-45 days.",
      stats: "15-45 days"
    },
    {
      icon: <Users className="w-8 h-8 text-red-600" />,
      title: "Expert Team",
      description: "Our certified professionals have 15+ years of experience in cinema technology and space design.",
      stats: "15+ years exp"
    },
    {
      icon: <Clock className="w-8 h-8 text-red-600" />,
      title: "24/7 Support",
      description: "Round-the-clock technical support and maintenance to keep your cinema running perfectly.",
      stats: "24/7 support"
    }
  ]

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Why Choose <span className="text-red-600">CineVerse</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We don't just install equipment - we create magical experiences that bring people together through the power of cinema.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-8 space-y-6">
                  {/* Icon with animated background */}
                  <div className="relative">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8 }}
                      className="w-16 h-16 bg-gradient-to-r from-red-100 to-orange-100 rounded-2xl flex items-center justify-center group-hover:from-red-600 group-hover:to-orange-600 transition-all duration-500"
                    >
                      <div className="group-hover:text-white transition-colors duration-500">
                        {feature.icon}
                      </div>
                    </motion.div>
                    <div className="absolute top-0 right-0 -mt-2 -mr-2">
                      <span className="px-2 py-1 bg-red-600 text-white text-xs rounded-full">
                        {feature.stats}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-red-600 transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Animated underline */}
                  <div className="w-0 h-0.5 bg-gradient-to-r from-red-600 to-orange-600 group-hover:w-full transition-all duration-500"></div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-red-50 border border-red-200 rounded-full text-red-700">
            <Award className="w-5 h-5" />
            <span>Trusted by 500+ clients across India</span>
          </div>
        </motion.div>

        {/* Our Partners Scrolling Reel */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-8">
            <p className="text-sm uppercase tracking-wider mb-2 font-bold text-[40px] text-transparent bg-clip-text bg-gradient-to-r from-[#CEA465] via-[#d4b078] to-[#CEA465]">Our Partners</p>
          </div>

          {/* Scrolling container */}
          <div className="relative overflow-hidden">
            {/* Gradient overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>
            
            <div className="flex overflow-hidden py-4">
              <motion.div
                className="flex gap-8 md:gap-12"
                animate={{
                  x: [0, "-50%"]
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ width: 'max-content' }}
              >
                {[
                  { logo: "https://images.unsplash.com/photo-1644105637454-4943bc520c6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb255JTIwbG9nbyUyMGJyYW5kfGVufDF8fHx8MTc2MDYwNjk5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 1" },
                  { logo: "https://images.unsplash.com/photo-1760386129108-d17b9cdfc4fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdWRpbyUyMGVxdWlwbWVudCUyMGJyYW5kJTIwbG9nb3xlbnwxfHx8fDE3NjA2MDY5OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 2" },
                  { logo: "https://images.unsplash.com/photo-1760037028517-e5cc6e3ebd3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwYnJhbmQlMjBsb2dvfGVufDF8fHx8MTc2MDUxNjU0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 3" },
                  { logo: "https://images.unsplash.com/photo-1683128069421-2c1881f70ed7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljcyUyMGJyYW5kJTIwbG9nb3xlbnwxfHx8fDE3NjA2MDcwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 4" },
                  { logo: "https://images.unsplash.com/photo-1661347998423-b15d37d6f61e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW1zdW5nJTIwbG9nbyUyMGJyYW5kfGVufDF8fHx8MTc2MDYwNzAwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 5" },
                  { logo: "https://images.unsplash.com/photo-1590664177914-9da6d6e8f0f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZyUyMGJyYW5kJTIwbG9nb3xlbnwxfHx8fDE3NjA2MDcwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 6" },
                  { logo: "https://images.unsplash.com/photo-1653499676737-becf2c9562c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9qZWN0b3IlMjBicmFuZCUyMGxvZ298ZW58MXx8fHwxNzYwNjA3MDAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 7" },
                  { logo: "https://images.unsplash.com/photo-1595409583957-5d1ec5869de9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGVha2VyJTIwYnJhbmQlMjBsb2dvfGVufDF8fHx8MTc2MDYwNzAwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 8" },
                  { logo: "https://images.unsplash.com/photo-1644105637454-4943bc520c6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb255JTIwbG9nbyUyMGJyYW5kfGVufDF8fHx8MTc2MDYwNjk5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 1" },
                  { logo: "https://images.unsplash.com/photo-1760386129108-d17b9cdfc4fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdWRpbyUyMGVxdWlwbWVudCUyMGJyYW5kJTIwbG9nb3xlbnwxfHx8fDE3NjA2MDY5OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 2" },
                  { logo: "https://images.unsplash.com/photo-1760037028517-e5cc6e3ebd3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwYnJhbmQlMjBsb2dvfGVufDF8fHx8MTc2MDUxNjU0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 3" },
                  { logo: "https://images.unsplash.com/photo-1683128069421-2c1881f70ed7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljcyUyMGJyYW5kJTIwbG9nb3xlbnwxfHx8fDE3NjA2MDcwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 4" },
                  { logo: "https://images.unsplash.com/photo-1661347998423-b15d37d6f61e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW1zdW5nJTIwbG9nbyUyMGJyYW5kfGVufDF8fHx8MTc2MDYwNzAwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 5" },
                  { logo: "https://images.unsplash.com/photo-1590664177914-9da6d6e8f0f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZyUyMGJyYW5kJTIwbG9nb3xlbnwxfHx8fDE3NjA2MDcwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 6" },
                  { logo: "https://images.unsplash.com/photo-1653499676737-becf2c9562c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9qZWN0b3IlMjBicmFuZCUyMGxvZ298ZW58MXx8fHwxNzYwNjA3MDAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 7" },
                  { logo: "https://images.unsplash.com/photo-1595409583957-5d1ec5869de9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGVha2VyJTIwYnJhbmQlMjBsb2dvfGVufDF8fHx8MTc2MDYwNzAwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Partner 8" }
                ].map((partner, index) => (
                  <div
                    key={`partner-${index}`}
                    className="flex-shrink-0 flex items-center justify-center px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl hover:border-[#CEA465] hover:shadow-lg transition-all duration-300 group"
                  >
                    <div className="w-32 h-16 md:w-40 md:h-20 relative">
                      <ImageWithFallback
                        src={partner.logo}
                        alt={partner.alt}
                        className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                      />
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}