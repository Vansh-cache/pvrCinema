import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Button } from './ui/button'
import { Play, Phone, Film, Star, Sparkles, Menu, X } from 'lucide-react'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { href: '#home', label: 'Home', icon: Star },
    { href: '#about', label: 'About', icon: Film },
    { href: '#services', label: 'Services', icon: Sparkles },
    { href: '#gallery', label: 'Gallery', icon: Play },
    { href: '#testimonials', label: 'Reviews', icon: Star },
    { href: '#contact', label: 'Contact', icon: Phone }
  ]

  return (
    <>
      {/* Cinematic spotlight background effect */}
      <div className="fixed top-0 left-0 w-full h-32 z-40 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            background: [
              'radial-gradient(600px circle at 0% 0%, rgba(255, 215, 0, 0.1) 0%, transparent 50%)',
              'radial-gradient(600px circle at 100% 0%, rgba(255, 215, 0, 0.1) 0%, transparent 50%)',
              'radial-gradient(600px circle at 0% 0%, rgba(255, 215, 0, 0.1) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full"
        />
      </div>

      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
        className="fixed top-[15px] left-1/2 transform -translate-x-1/2 z-50 w-[95%] max-w-[95%] sm:w-[90%] sm:max-w-[90%] bg-gradient-to-r from-black via-gray-900 to-black backdrop-blur-xl border border-yellow-400/40 rounded-2xl"
        style={{
          background: 'linear-gradient(135deg, rgba(0,0,0,0.95) 0%, rgba(20,20,20,0.98) 50%, rgba(0,0,0,0.95) 100%)',
          boxShadow: '0 8px 32px rgba(255, 215, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
        }}
      >

        <div className="w-full max-w-full mx-auto px-4 sm:px-6 py-3 overflow-hidden">
          <div className="flex items-center justify-between min-w-0 gap-3 sm:gap-4">
            {/* Logo with film reel animation */}
            <motion.div 
              className="flex items-center space-x-2 lg:space-x-1 group cursor-pointer flex-shrink-0"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Animated film reel */}
              <div className="relative">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="w-8 h-8 bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 rounded-full flex items-center justify-center relative shadow-lg"
                  style={{
                    boxShadow: '0 0 15px rgba(255, 215, 0, 0.2), inset 0 2px 4px rgba(0,0,0,0.2)'
                  }}
                >
                  {/* Film reel holes */}
                  <div className="absolute w-2 h-2 bg-black rounded-full top-1 left-1/2 transform -translate-x-1/2" />
                  <div className="absolute w-1 h-1 bg-black rounded-full bottom-1 left-1" />
                  <div className="absolute w-1 h-1 bg-black rounded-full bottom-1 right-1" />
                  <div className="absolute w-1 h-1 bg-black rounded-full top-2 left-1" />
                  <div className="absolute w-1 h-1 bg-black rounded-full top-2 right-1" />
                  
                  <Play className="w-3 h-3 text-black fill-current z-10" />
                </motion.div>
                
                {/* Glowing ring effect */}
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 w-8 h-8 border border-yellow-400/50 rounded-full"
                />
              </div>

              {/* Brand text with cinematic styling */}
              <div className="relative">
                <motion.h1 
                  className="text-base sm:text-lg font-bold tracking-tight bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent"
                  style={{
                    fontFamily: 'serif',
                    textShadow: '0 0 12px rgba(255, 215, 0, 0.35)'
                  }}
                  whileHover={{ scale: 1.01 }}
                >
                  CineVerse
                </motion.h1>
                <motion.p 
                  className="text-xs text-gray-300 tracking-wider uppercase hidden xl:block"
                  initial={{ opacity: 0.7 }}
                  whileHover={{ opacity: 1 }}
                >
                  <motion.span
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    ✦
                  </motion.span>
                  {' '}Cinema Solutions{' '}
                  <motion.span
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  >
                    ✦
                  </motion.span>
                </motion.p>
                
                {/* Sparkle effects */}
                <motion.div
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-1 right-0 lg:-top-0.5 lg:right-0 text-yellow-400"
                >
                  <Sparkles className="w-3 h-3" />
                </motion.div>
              </div>
            </motion.div>

            {/* Desktop Navigation with cinematic styling */}
            <nav className="hidden lg:flex items-center space-x-0.5 flex-1 justify-center max-w-md">
              {navItems.map((item, index) => {
                const IconComponent = item.icon
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    className="relative group px-2 py-2 rounded-lg transition-all duration-300 hover:bg-gradient-to-r hover:from-yellow-400/20 hover:to-red-500/20"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Background glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/0 to-red-500/0 group-hover:from-yellow-400/10 group-hover:to-red-500/10 rounded-lg transition-all duration-300" />
                    
                    <div className="relative flex items-center space-x-1 z-10">
                      <IconComponent className="w-3 h-3 text-gray-300 group-hover:text-yellow-400 transition-colors" />
                      <span className="text-gray-300 group-hover:text-white transition-colors font-medium text-sm">
                        {item.label}
                      </span>
                    </div>
                    
                    {/* Underline effect */}
                    <motion.div
                      className="absolute bottom-0 left-1/2 h-0.5 bg-gradient-to-r from-yellow-400 to-red-500"
                      initial={{ width: 0, x: '-50%' }}
                      whileHover={{ width: '80%' }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.a>
                )
              })}
            </nav>

            {/* CTA Buttons with cinematic styling */}
            <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="hidden md:block"
              >
                <Button 
                  variant="outline" 
                  size="sm"
                  className="flex items-center space-x-1 bg-transparent border border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/10 hover:border-yellow-400 transition-all duration-300 px-2 sm:px-3 py-1 text-xs whitespace-nowrap"
                  style={{ filter: 'drop-shadow(0 0 15px rgba(255, 215, 0, 0.2))' }}
                >
                  <Phone className="w-3 h-3" />
                  <span className="hidden xl:inline">Call</span>
                </Button>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  size="sm"
                  onClick={() => {
                    const contactSection = document.getElementById('contact')
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                  className="bg-gradient-to-r from-red-600 via-red-500 to-orange-500 hover:from-red-700 hover:via-red-600 hover:to-orange-600 text-white border-0 shadow-lg relative overflow-hidden px-2 sm:px-3 py-1 text-xs cursor-pointer"
                  style={{ filter: 'drop-shadow(0 0 20px rgba(239, 68, 68, 0.3))' }}
                >
                  {/* Button shimmer effect */}
                  <motion.div
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                  <span className="relative z-10 flex items-center space-x-1">
                    <Star className="w-3 h-3" />
                    <span className="whitespace-nowrap hidden sm:inline">Lights, Camera, Action!</span>
                    <span className="whitespace-nowrap sm:hidden">Book Now</span>
                  </span>
                </Button>
              </motion.div>

              {/* Mobile menu button */}
              <motion.button
                className="lg:hidden w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center text-black flex-shrink-0"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <AnimatePresence mode="wait">
                  {isMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-4 h-4 sm:w-5 sm:h-5" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden border-t border-yellow-400/20 bg-black/95 backdrop-blur-xl"
            >
              <div className="container mx-auto px-4 sm:px-6 py-4">
                <div className="space-y-2">
                  {navItems.map((item, index) => {
                    const IconComponent = item.icon
                    return (
                      <motion.a
                        key={item.href}
                        href={item.href}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center space-x-3 py-3 px-4 rounded-lg bg-gradient-to-r from-gray-800/50 to-gray-900/50 hover:from-yellow-400/20 hover:to-red-500/20 transition-all duration-300 group"
                        onClick={() => setIsMenuOpen(false)}
                        whileHover={{ scale: 1.02, x: 5 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <IconComponent className="w-5 h-5 text-yellow-400 group-hover:text-white transition-colors" />
                        <span className="text-gray-300 group-hover:text-white transition-colors font-medium">
                          {item.label}
                        </span>
                      </motion.a>
                    )
                  })}
                  
                  {/* Mobile CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="pt-4 space-y-3"
                  >
                    <Button 
                      className="w-full bg-transparent border-2 border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/10"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call Director
                    </Button>
                    <Button 
                      className="w-full bg-gradient-to-r from-red-600 to-orange-500 text-white"
                      onClick={() => {
                        setIsMenuOpen(false)
                        const contactSection = document.getElementById('contact')
                        if (contactSection) {
                          contactSection.scrollIntoView({ behavior: 'smooth' })
                        }
                      }}
                    >
                      <Star className="w-4 h-4 mr-2" />
                      Lights, Camera, Action!
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>


      </motion.header>
    </>
  )
}