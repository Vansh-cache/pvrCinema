import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { Play, Maximize, ExternalLink, Star, Award, Clock } from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { GalleryModal } from './GalleryModal'
import { FadeIn } from './SimpleAnimations'

export default function Gallery() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState("All")
  
  const galleryData = {
    "Residential": [
      {
        image: "https://images.unsplash.com/photo-1710131459450-7c384b8be18f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob21lJTIwdGhlYXRlciUyMGNpbmVtYSUyMHNlYXRpbmd8ZW58MXx8fHwxNzU4NzMzNTc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        title: "Premium Family Theatre",
        category: "Residential",
        description: "Luxury recliner seating with Dolby Atmos sound",
        specs: "7.1 Surround • 4K HDR • 12 Seats",
        price: "₹15-25 Lakhs",
        duration: "3-4 weeks",
        rating: 4.9,
        features: ["Dolby Atmos", "4K Projection", "Smart Lighting"]
      },
      {
        image: "https://images.unsplash.com/photo-1756729924464-7e6a0ec1c82a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob21lJTIwdGhlYXRlciUyMHByb2plY3RvcnxlbnwxfHx8fDE3NTg3MzM1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        title: "Modern Home Cinema",
        category: "Residential",
        description: "Minimalist design with cutting-edge technology",
        specs: "5.1 Audio • 4K Laser • 8 Seats",
        price: "₹8-15 Lakhs",
        duration: "2-3 weeks",
        rating: 4.8,
        features: ["Laser Projection", "Acoustic Treatment", "Smart Home Integration"]
      },
      {
        image: "https://images.unsplash.com/photo-1517486518908-97a5f91b325f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob21lJTIwdGhlYXRyZSUyMGNpbmVtYXxlbnwxfHx8fDE3NTg3Mjk1MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        title: "Luxury Villa Theatre",
        category: "Residential",
        description: "Grand cinema experience for luxury homes",
        specs: "9.2 Atmos • 8K Ready • 16 Seats",
        price: "₹35-50 Lakhs",
        duration: "4-6 weeks",
        rating: 5.0,
        features: ["8K Compatibility", "Premium Seating", "Climate Control"]
      }
    ],
    "Corporate": [
      {
        image: "https://images.unsplash.com/photo-1758691736591-5bf31a5d0dea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBjb25mZXJlbmNlJTIwcm9vbSUyMHNjcmVlbnxlbnwxfHx8fDE3NTg3MzM1ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        title: "Executive Boardroom",
        category: "Corporate",
        description: "High-end presentation systems for corporate meetings",
        specs: "4K Display • Wireless Presentation • 20 Capacity",
        price: "₹12-20 Lakhs",
        duration: "2-3 weeks",
        rating: 4.7,
        features: ["Wireless Casting", "Video Conferencing", "Sound Masking"]
      },
      {
        image: "https://images.unsplash.com/photo-1758691736493-aa6d22c0f8a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBib2FyZHJvb20lMjBwcmVzZW50YXRpb258ZW58MXx8fHwxNzU4NzMzNTgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        title: "Corporate Training Center",
        category: "Corporate",
        description: "Multi-purpose training and presentation facility",
        specs: "Multiple Screens • Interactive • 50 Capacity",
        price: "₹25-35 Lakhs",
        duration: "3-4 weeks",
        rating: 4.9,
        features: ["Interactive Displays", "Live Streaming", "Recording Capability"]
      },
      {
        image: "https://images.unsplash.com/photo-1703355685952-03ed19f70f51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBtZWV0aW5nJTIwcm9vbXxlbnwxfHx8fDE3NTg3MTU3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        title: "Tech Company Lounge",
        category: "Corporate",
        description: "Relaxation space with entertainment systems",
        specs: "Smart TVs • Gaming Setup • Casual Seating",
        price: "₹8-12 Lakhs",
        duration: "1-2 weeks",
        rating: 4.6,
        features: ["Gaming Systems", "Streaming Services", "Ambient Lighting"]
      }
    ],
    "Hospitality": [
      {
        image: "https://images.unsplash.com/photo-1641851962761-43d3c1a34360?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGx1eHVyeSUyMGxvdW5nZSUyMGVudGVydGFpbm1lbnR8ZW58MXx8fHwxNzU4NzMzNTg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        title: "Hotel VIP Lounge",
        category: "Hospitality",
        description: "Exclusive entertainment space for premium guests",
        specs: "Premium Sound • Multiple Zones • Bar Integration",
        price: "₹18-30 Lakhs",
        duration: "3-4 weeks",
        rating: 4.8,
        features: ["Multi-Zone Audio", "Mood Lighting", "Concierge Integration"]
      },
      {
        image: "https://images.unsplash.com/photo-1743685889437-210ad44b6c5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHNjcmVlbmluZyUyMHJvb20lMjBjaW5lbWF8ZW58MXx8fHwxNzU4NzMzNTg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        title: "Resort Screening Room",
        category: "Hospitality",
        description: "Private cinema for resort entertainment",
        specs: "Outdoor Compatible • Weather Resistant • 30 Capacity",
        price: "₹22-40 Lakhs",
        duration: "4-5 weeks",
        rating: 4.9,
        features: ["Outdoor Projection", "Weather Protection", "Event Hosting"]
      },
      {
        image: "https://images.unsplash.com/photo-1560703652-7838c2525e2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGx1eHVyeSUyMHN1aXRlfGVufDF8fHx8MTc1ODcyOTUzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        title: "Presidential Suite Cinema",
        category: "Hospitality",
        description: "Ultra-luxury entertainment for VIP suites",
        specs: "Personal Butler • Custom Content • Private Chef",
        price: "₹45-75 Lakhs",
        duration: "5-6 weeks",
        rating: 5.0,
        features: ["Personal Service", "Custom Programming", "Luxury Amenities"]
      }
    ],
    "Gaming Setup": [
      {
        image: "https://images.unsplash.com/photo-1636914086911-e2a87814479b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzZXR1cCUyMHJvb218ZW58MXx8fHwxNzYwNjA2NDY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        title: "Premium Gaming Lounge",
        category: "Gaming Setup",
        description: "Cinema-quality screens with high-performance gaming systems",
        specs: "144Hz 4K • 7.1 Audio • RGB Lighting • 10 Stations",
        price: "₹10-18 Lakhs",
        duration: "2-3 weeks",
        rating: 4.8,
        features: ["High Refresh Rate", "Low Latency Audio", "Gaming Peripherals"]
      },
      {
        image: "https://images.unsplash.com/photo-1587095951604-b9d924a3fda0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwYXJlbmF8ZW58MXx8fHwxNzYwNTAwMzIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        title: "E-Sports Training Arena",
        category: "Gaming Setup",
        description: "Professional-grade gaming facility with streaming setup",
        specs: "240Hz Displays • Professional Audio • Streaming Suite",
        price: "₹30-50 Lakhs",
        duration: "4-5 weeks",
        rating: 4.9,
        features: ["Pro Gaming Rigs", "Broadcast Equipment", "Team Training Area"]
      },
      {
        image: "https://images.unsplash.com/photo-1580617971627-cffa74e39d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBsb3VuZ2V8ZW58MXx8fHwxNzYwNjA2NDY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        title: "Hybrid Cinema Gaming Room",
        category: "Gaming Setup",
        description: "Versatile space for both gaming and movie experiences",
        specs: "120Hz 4K • Dual Mode • Dolby Audio • 8 Seats",
        price: "₹15-28 Lakhs",
        duration: "3-4 weeks",
        rating: 4.7,
        features: ["Dual Purpose", "Console & PC Ready", "Immersive Sound"]
      }
    ]
  }

  const getAllItems = () => {
    return Object.values(galleryData).flat()
  }

  const getFilteredItems = () => {
    if (activeCategory === "All") {
      return getAllItems()
    }
    return galleryData[activeCategory] || []
  }

  const categories = ["All", "Residential", "Corporate", "Hospitality", "Gaming Setup"]

  return (
    <section id="gallery" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Project <span className="text-[#CEA465]">Gallery</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of successful virtual theatre installations across various environments and industries.
          </p>
        </motion.div>

        {/* Enhanced Category Filter */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <Button
              key={index}
              variant={category === activeCategory ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={`${
                category === activeCategory 
                  ? 'bg-[#CEA465] hover:bg-[#B8935A] text-white' 
                  : 'hover:bg-[#CEA465]/10 hover:text-[#CEA465] hover:border-[#CEA465]/30 text-black'
              } transition-all duration-300 px-6 py-3 text-lg font-medium`}
            >
              {category}
              {category !== "All" && (
                <span className="ml-2 text-xs bg-white/20 px-2 py-1 rounded-full">
                  {galleryData[category]?.length || 0}
                </span>
              )}
            </Button>
          ))}
        </motion.div>

        {/* Enhanced Gallery Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          >
            {getFilteredItems().map((item, index) => (
              <motion.div
                key={`${activeCategory}-${index}`}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => setIsModalOpen(true)}
              >
                <Card className="overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 bg-white">
                  <div className="relative">
                    {/* Image Container */}
                    <div className="relative h-64 overflow-hidden">
                      <ImageWithFallback 
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                      
                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center px-3 py-1 bg-[#CEA465] text-white text-sm font-medium rounded-full shadow-lg">
                          {item.category}
                        </span>
                      </div>
                      
                      {/* Rating Badge */}
                      <div className="absolute top-4 right-4">
                        <div className="flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-semibold text-gray-900">{item.rating}</span>
                        </div>
                      </div>
                      
                      {/* Play Icon */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-16 h-16 bg-[#CEA465]/90 rounded-full flex items-center justify-center shadow-xl">
                          <Play className="w-6 h-6 text-white fill-current ml-1" />
                        </div>
                      </div>
                      
                      {/* Bottom Info Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="text-white font-bold text-lg mb-1 group-hover:text-[#CEA465] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-gray-200 text-sm mb-2">
                          {item.description}
                        </p>
                        <div className="text-xs text-gray-300">
                          {item.specs}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-6 space-y-4">
                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {item.features.map((feature, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                    
                    {/* Stats Row */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1 text-green-600">
                        <Award className="w-4 h-4" />
                        <span className="font-semibold">{item.price}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-blue-600">
                        <Clock className="w-4 h-4" />
                        <span>{item.duration}</span>
                      </div>
                    </div>
                    
                    {/* Action Button */}
                    <Button 
                      className="w-full bg-gradient-to-r from-[#CEA465] to-[#D4AF6E] hover:from-[#B8935A] hover:to-[#CEA465] text-white"
                      onClick={(e) => {
                        e.stopPropagation()
                        setIsModalOpen(true)
                      }}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Enhanced Call to Action */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-r from-[#CEA465] via-[#B8935A] to-[#D4AF6E] rounded-3xl p-8 lg:p-12 text-white overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full -translate-x-16 -translate-y-16"></div>
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-white rounded-full translate-x-24 translate-y-24"></div>
          </div>
          
          <div className="relative z-10 text-center">
            <h3 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Create Your Own Virtual Theatre?</h3>
            <p className="text-white mb-8 max-w-2xl mx-auto text-lg">
              Let our expert team design and install a custom cinema solution that transforms your space into an unforgettable entertainment experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-white text-[#CEA465] hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
                onClick={() => setIsModalOpen(true)}
              >
                <Play className="w-5 h-5 mr-2" />
                View Gallery
              </Button>
              <Button 
                variant="outline" 
                className="border-white text-black bg-white hover:bg-gray-100 hover:text-[#CEA465] px-8 py-3 text-lg font-semibold"
              >
                <Award className="w-5 h-5 mr-2" />
                Schedule Consultation
              </Button>
            </div>
          </div>
        </motion.div>
        
        {/* Gallery Modal */}
        <GalleryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </section>
  )
}