import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, Play, Heart, Share2, Maximize2, Clock, MapPin, Star, Award, Eye, Zap } from 'lucide-react'
import { Button } from './ui/button'
import { ImageWithFallback } from './figma/ImageWithFallback'

interface GalleryModalProps {
  isOpen: boolean
  onClose: () => void
}

export function GalleryModal({ isOpen, onClose }: GalleryModalProps) {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)
  const [playingGifs, setPlayingGifs] = useState<Set<number>>(new Set())

  const galleryItems = [
    // First Row - 3 equal grids (Installation Process Focus)
    {
      id: 1,
      title: "Home Theater Installation Process",
      category: "Installation",
      description: "Step-by-step installation process showing our expert team setting up premium home cinema",
      image: "https://images.unsplash.com/photo-1625961332600-f6eac385c6ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwdGhlYXRlciUyMGluc3RhbGxhdGlvbiUyMHNldHVwJTIwcHJvY2Vzc3xlbnwxfHx8fDE3NTg3MzQwODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      video: "https://media.giphy.com/media/l0ExhcMymdL6TrZ84/giphy.gif", // Installation timelapse
      location: "Client Home, Mumbai",
      duration: "Live Installation",
      rating: 4.9,
      price: "Watch Process",
      features: ["Site Survey", "Equipment Setup", "Testing", "Handover"],
      gridClass: "row-1",
      isInstallation: true
    },
    {
      id: 2, 
      title: "Projector & Screen Installation",
      category: "Installation",
      description: "Professional installation of 4K laser projector and acoustically transparent screen",
      image: "https://images.unsplash.com/photo-1584980770387-586712373e40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobmljaWFuJTIwaW5zdGFsbGluZyUyMHByb2plY3RvciUyMHNjcmVlbnxlbnwxfHx8fDE3NTg3MzQwODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      video: "https://media.giphy.com/media/xT9IgzoKnwFNmISR8I/giphy.gif", // Technical installation
      location: "Corporate Office, Gurgaon", 
      duration: "Installation Day",
      rating: 4.8,
      price: "Live Setup",
      features: ["Ceiling Mount", "Screen Install", "Calibration", "Testing"],
      gridClass: "row-1",
      isInstallation: true
    },
    {
      id: 3,
      title: "Audio System Wiring & Setup",
      category: "Installation", 
      description: "Behind-the-scenes look at professional audio wiring and speaker placement",
      image: "https://images.unsplash.com/photo-1752852381837-ce679ffdab31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwdGhlYXRlciUyMHdpcmluZyUyMHNldHVwJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc1ODczNDEwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      video: "https://media.giphy.com/media/3oKIPnAiaMCws8nOsE/giphy.gif", // Wiring process
      location: "Premium Villa, Delhi",
      duration: "Setup Process", 
      rating: 4.7,
      price: "Watch Install",
      features: ["Cable Management", "Speaker Placement", "Acoustic Treatment", "Testing"],
      gridClass: "row-1",
      isInstallation: true
    },
    // Second Row - 1 wide grid (Completed Installation Showcase)
    {
      id: 4,
      title: "Complete Installation Journey - From Empty Room to Cinema Paradise",
      category: "Before & After",
      description: "Watch the complete transformation of an empty room into a state-of-the-art private cinema with 150\" screen, Dolby Atmos sound, luxury seating, and smart home integration. See our team's precision and craftsmanship in action.",
      image: "https://images.unsplash.com/photo-1517486518908-97a5f91b325f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob21lJTIwdGhlYXRyZSUyMGNpbmVtYXxlbnwxfHx8fDE3NTg3Mjk1MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      video: "https://media.giphy.com/media/xTiTnxpjYT0tMqTdW0/giphy.gif", // Time-lapse transformation
      location: "Luxury Residence, Pune",
      duration: "45-Day Transformation",
      rating: 5.0,
      price: "₹45L Project", 
      features: ["Complete Design", "Custom Carpentry", "Premium Equipment", "Smart Integration", "Acoustic Treatment", "Final Testing"],
      gridClass: "row-2-wide",
      isInstallation: true
    },
    // Third Row - 2 grids (Technical Installation & Corporate Setup)
    {
      id: 5,
      title: "Advanced AV Equipment Installation",
      category: "Technical Setup",
      description: "Professional installation and calibration of high-end audio-visual equipment and control systems",
      image: "https://images.unsplash.com/photo-1687389821836-5f8ee8b9e5b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdWRpbyUyMHZpc3VhbCUyMGVxdWlwbWVudCUyMGluc3RhbGxhdGlvbnxlbnwxfHx8fDE3NTg3MzQxMDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      video: "https://media.giphy.com/media/26tn33aiTi1jkl6H6/giphy.gif", // Equipment setup
      location: "Tech Hub, Hyderabad",
      duration: "Installation Process",
      rating: 4.8,
      price: "Live Demo",
      features: ["Equipment Rack", "Signal Routing", "System Config", "Testing"],
      gridClass: "row-3",
      isInstallation: true
    },
    {
      id: 6,
      title: "Corporate Boardroom Setup",
      category: "Corporate Install",
      description: "Complete corporate boardroom transformation with presentation systems and video conferencing",
      image: "https://images.unsplash.com/photo-1707598973296-255b29445512?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBjb25mZXJlbmNlJTIwcm9vbSUyMHNldHVwJTIwaW5zdGFsbGF0aW9ufGVufDF8fHx8MTc1ODczNDA4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      video: "https://media.giphy.com/media/l46CyJmS9KUbokzsI/giphy.gif", // Office setup
      location: "Corporate Tower, Bangalore",
      duration: "Setup Complete",
      rating: 4.9,
      price: "Watch Setup",
      features: ["Display Install", "Conference Setup", "Wireless Config", "Training"],
      gridClass: "row-3",
      isInstallation: true
    }
  ]

  const handleMouseEnter = (itemId: number) => {
    setHoveredItem(itemId)
    // Add a small delay before playing GIF for better UX
    setTimeout(() => {
      setPlayingGifs(prev => new Set([...prev, itemId]))
    }, 200)
  }

  const handleMouseLeave = (itemId: number) => {
    setHoveredItem(null)
    // Keep GIF playing briefly after mouse leaves for smooth transition
    setTimeout(() => {
      setPlayingGifs(prev => {
        const newSet = new Set(prev)
        newSet.delete(itemId)
        return newSet
      })
    }, 300)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 30 }}
            className="bg-white rounded-3xl w-full max-w-7xl max-h-[95vh] overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modern Header */}
            <div className="relative bg-gradient-to-r from-red-600 via-red-700 to-orange-600 p-6">
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">Installation Gallery</h2>
                  <p className="text-red-100">Live installations & setup processes - Hover to see GIFs!</p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="hidden md:flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                    <Zap className="w-4 h-4 text-yellow-300" />
                    <span className="text-white text-sm font-medium">Hover for Live Action</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20"
                  >
                    <Share2 className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={onClose}
                    className="h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20"
                  >
                    <X className="w-6 h-6" />
                  </Button>
                </div>
              </div>
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full translate-x-16 -translate-y-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full -translate-x-12 translate-y-12"></div>
              </div>
            </div>

            {/* Custom Grid Layout */}
            <div className="overflow-y-auto max-h-[calc(95vh-140px)] p-6">
              <div className="space-y-6">
                
                {/* First Row - 3 Equal Grids (Installation Processes) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {galleryItems.filter(item => item.gridClass === "row-1").map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-black cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-300"
                      onMouseEnter={() => handleMouseEnter(item.id)}
                      onMouseLeave={() => handleMouseLeave(item.id)}
                    >
                      {/* Image/Video with Hover-to-Play GIF */}
                      <div className="absolute inset-0">
                        {playingGifs.has(item.id) ? (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            className="relative w-full h-full"
                          >
                            <ImageWithFallback 
                              src={item.video}
                              alt={`${item.title} - Installation Process`}
                              className="w-full h-full object-cover"
                            />
                            {/* GIF Playing Indicator */}
                            <div className="absolute top-3 left-3 z-20">
                              <div className="flex items-center space-x-1 bg-green-500 px-2 py-1 rounded-full text-xs text-white font-medium shadow-lg">
                                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                                <span>LIVE</span>
                              </div>
                            </div>
                          </motion.div>
                        ) : (
                          <ImageWithFallback 
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      </div>

                      {/* Installation Badge */}
                      <div className="absolute top-4 left-4 z-10">
                        <span className="px-3 py-1 bg-orange-600 text-white text-sm font-medium rounded-full shadow-lg border border-white/20">
                          {item.category}
                        </span>
                      </div>

                      {/* Rating Badge */}
                      <div className="absolute top-4 right-4 z-10">
                        <div className="flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-semibold text-gray-900">{item.rating}</span>
                        </div>
                      </div>

                      {/* Hover Instructions */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                        <motion.div
                          initial={{ scale: 0, y: 20 }}
                          animate={{ 
                            scale: hoveredItem === item.id ? 1 : 0,
                            y: hoveredItem === item.id ? 0 : 20
                          }}
                          transition={{ type: "spring", stiffness: 200, damping: 15 }}
                          className="bg-gradient-to-r from-orange-600 to-red-600 backdrop-blur-md rounded-full px-6 py-3 border-2 border-white/20 shadow-2xl"
                        >
                          <div className="flex items-center space-x-2 text-white">
                            <Play className="w-4 h-4 fill-current" />
                            <span className="font-semibold text-sm">Watch Installation</span>
                          </div>
                        </motion.div>
                      </div>

                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                        <h3 className="text-white font-bold text-lg mb-1 group-hover:text-yellow-400 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-gray-300 text-sm mb-3 line-clamp-2">
                          {item.description}
                        </p>
                        <div className="flex items-center justify-between text-xs text-gray-400">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>{item.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{item.duration}</span>
                          </div>
                        </div>
                      </div>

                      {/* Hover Glow */}
                      <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-red-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay" />
                    </motion.div>
                  ))}
                </div>

                {/* Second Row - 1 Wide Grid (Complete Transformation) */}
                <div className="w-full">
                  {galleryItems.filter(item => item.gridClass === "row-2-wide").map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="group relative aspect-[21/9] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-black cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-300"
                      onMouseEnter={() => handleMouseEnter(item.id)}
                      onMouseLeave={() => handleMouseLeave(item.id)}
                    >
                      {/* Image/Video */}
                      <div className="absolute inset-0">
                        {playingGifs.has(item.id) ? (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            className="relative w-full h-full"
                          >
                            <ImageWithFallback 
                              src={item.video}
                              alt={`${item.title} - Complete Transformation`}
                              className="w-full h-full object-cover"
                            />
                            {/* Large GIF Playing Indicator */}
                            <div className="absolute top-6 left-6 z-20">
                              <div className="flex items-center space-x-2 bg-green-500 px-4 py-2 rounded-full text-white font-medium shadow-lg">
                                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                                <span>TRANSFORMATION IN PROGRESS</span>
                              </div>
                            </div>
                          </motion.div>
                        ) : (
                          <ImageWithFallback 
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-black/80" />
                      </div>

                      {/* Category Badge */}
                      <div className="absolute top-6 left-6 z-10">
                        <span className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full shadow-lg border border-white/20">
                          {item.category}
                        </span>
                      </div>

                      {/* Premium Badge */}
                      <div className="absolute top-6 right-6 z-10">
                        <div className="flex items-center space-x-2 bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-2 rounded-full">
                          <Award className="w-4 h-4 text-white" />
                          <span className="text-white font-semibold text-sm">Complete Journey</span>
                        </div>
                      </div>

                      {/* Large Hover Instructions */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                        <motion.div
                          initial={{ scale: 0, y: 20 }}
                          animate={{ 
                            scale: hoveredItem === item.id ? 1 : 0,
                            y: hoveredItem === item.id ? 0 : 20
                          }}
                          transition={{ type: "spring", stiffness: 200, damping: 15 }}
                          className="bg-gradient-to-r from-purple-600 to-pink-600 backdrop-blur-md rounded-full px-8 py-4 border-4 border-white/30 shadow-2xl"
                        >
                          <div className="flex items-center space-x-3 text-white">
                            <Play className="w-6 h-6 fill-current" />
                            <span className="font-bold text-lg">Watch Complete Transformation</span>
                          </div>
                        </motion.div>
                      </div>

                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-8 z-10">
                        <div className="grid md:grid-cols-2 gap-8 items-end">
                          <div>
                            <h3 className="text-white font-bold text-3xl mb-3 group-hover:text-yellow-400 transition-colors">
                              {item.title}
                            </h3>
                            <p className="text-gray-300 text-lg mb-4 leading-relaxed">
                              {item.description}
                            </p>
                            <div className="flex items-center space-x-6 text-sm text-gray-400">
                              <div className="flex items-center space-x-2 bg-black/50 px-3 py-2 rounded-lg backdrop-blur-sm">
                                <MapPin className="w-4 h-4 text-red-400" />
                                <span>{item.location}</span>
                              </div>
                              <div className="flex items-center space-x-2 bg-black/50 px-3 py-2 rounded-lg backdrop-blur-sm">
                                <Clock className="w-4 h-4 text-blue-400" />
                                <span>{item.duration}</span>
                              </div>
                              <div className="flex items-center space-x-2 bg-black/50 px-3 py-2 rounded-lg backdrop-blur-sm">
                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                <span>{item.rating}</span>
                              </div>
                            </div>
                          </div>
                          <div>
                            <div className="grid grid-cols-3 gap-3 mb-4">
                              {item.features.map((feature, idx) => (
                                <div key={idx} 
                                     className="text-center p-3 bg-black/40 backdrop-blur-sm rounded-lg border border-white/10">
                                  <div className="text-white font-semibold text-sm">{feature}</div>
                                </div>
                              ))}
                            </div>
                            <div className="text-right">
                              <div className="text-3xl font-bold text-green-400 mb-1">{item.price}</div>
                              <div className="text-sm text-gray-400">Investment Range</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Enhanced Hover Glow */}
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-pink-500/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
                    </motion.div>
                  ))}
                </div>

                {/* Third Row - 2 Grids (Technical & Corporate Installs) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {galleryItems.filter(item => item.gridClass === "row-3").map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                      className="group relative aspect-[16/10] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-black cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-300"
                      onMouseEnter={() => handleMouseEnter(item.id)}
                      onMouseLeave={() => handleMouseLeave(item.id)}
                    >
                      {/* Image/Video */}
                      <div className="absolute inset-0">
                        {playingGifs.has(item.id) ? (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            className="relative w-full h-full"
                          >
                            <ImageWithFallback 
                              src={item.video}
                              alt={`${item.title} - Technical Setup`}
                              className="w-full h-full object-cover"
                            />
                            {/* GIF Playing Indicator */}
                            <div className="absolute top-3 left-3 z-20">
                              <div className="flex items-center space-x-1 bg-blue-500 px-2 py-1 rounded-full text-xs text-white font-medium shadow-lg">
                                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                                <span>SETUP</span>
                              </div>
                            </div>
                          </motion.div>
                        ) : (
                          <ImageWithFallback 
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      </div>

                      {/* Category Badge */}
                      <div className="absolute top-4 left-4 z-10">
                        <span className="px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full shadow-lg">
                          {item.category}
                        </span>
                      </div>

                      {/* Rating Badge */}
                      <div className="absolute top-4 right-4 z-10">
                        <div className="flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-semibold text-gray-900">{item.rating}</span>
                        </div>
                      </div>

                      {/* Hover Instructions */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                        <motion.div
                          initial={{ scale: 0, y: 20 }}
                          animate={{ 
                            scale: hoveredItem === item.id ? 1 : 0,
                            y: hoveredItem === item.id ? 0 : 20
                          }}
                          transition={{ type: "spring", stiffness: 200, damping: 15 }}
                          className="bg-gradient-to-r from-blue-600 to-purple-600 backdrop-blur-md rounded-full px-6 py-3 border-2 border-white/20 shadow-2xl"
                        >
                          <div className="flex items-center space-x-2 text-white">
                            <Play className="w-4 h-4 fill-current" />
                            <span className="font-semibold text-sm">Watch Setup</span>
                          </div>
                        </motion.div>
                      </div>

                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                        <h3 className="text-white font-bold text-xl mb-2 group-hover:text-yellow-400 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-gray-300 text-sm mb-3 line-clamp-2">
                          {item.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-xs text-gray-400">
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>{item.location}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{item.duration}</span>
                            </div>
                          </div>
                          <div className="text-lg font-bold text-green-400">{item.price}</div>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-3">
                          {item.features.slice(0, 4).map((feature, idx) => (
                            <span key={idx} className="px-2 py-1 bg-black/40 text-xs text-gray-300 rounded-md backdrop-blur-sm">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Hover Glow */}
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay" />
                    </motion.div>
                  ))}
                </div>

                {/* Call to Action Footer */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="bg-gradient-to-r from-red-600 via-red-700 to-orange-600 rounded-2xl p-8 text-center text-white relative overflow-hidden mt-8"
                >
                  <div className="absolute inset-0 opacity-10">
                    <div className="w-full h-full bg-white rounded-full scale-150 translate-x-1/2 -translate-y-1/2"></div>
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-3">Ready to See Your Space Transform?</h3>
                    <p className="text-red-100 mb-6 max-w-2xl mx-auto">
                      Experience the CineVerse magic firsthand. Watch our expert team bring cinema to your space with precision and care.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3 font-semibold">
                        <Eye className="w-5 h-5 mr-2" />
                        Schedule Live Demo
                      </Button>
                      <Button variant="outline" className="border-white text-black bg-white hover:bg-gray-100 px-8 py-3 font-semibold">
                        <Heart className="w-5 h-5 mr-2" />
                        Start Your Project
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}