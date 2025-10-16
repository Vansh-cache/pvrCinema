import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Star, Play, Pause, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { FadeIn } from './SimpleAnimations'

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [playingVideo, setPlayingVideo] = useState<number | null>(null)

  const testimonials = [
    {
      name: "Rajesh Sharma",
      role: "Business Owner",
      company: "Sharma Enterprises",
      location: "Mumbai",
      rating: 5,
      text: "CineVerse transformed our office conference room into an amazing entertainment space. The team's professionalism and attention to detail was outstanding. Our clients are always impressed!",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hbiUyMGluZGlhbnxlbnwxfHx8fDE3NTg3MzAyNjV8MA&ixlib=rb-4.1.0&q=80&w=400",
      video: "https://sample-videos.com/zip/10/mp4/SampleVideo_640x360_1mb.mp4",
      project: "Corporate Entertainment Suite"
    },
    {
      name: "Priya & Ankit Gupta",
      role: "Homeowners",
      company: "Private Residence",
      location: "Delhi",
      rating: 5,
      text: "We always dreamed of having a home theater, and CineVerse made it a reality! The installation was seamless, and now we enjoy movie nights with our family every weekend. Absolutely worth it!",
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBpbmRpYW58ZW58MXx8fHwxNzU4NzMwMjY5fDA&ixlib=rb-4.1.0&q=80&w=400",
      video: "https://sample-videos.com/zip/10/mp4/SampleVideo_640x360_2mb.mp4",
      project: "Luxury Home Theater"
    },
    {
      name: "Vikram Malhotra",
      role: "Hotel Manager",
      company: "Grand Palace Hotel",
      location: "Gurgaon",
      rating: 5,
      text: "Our VIP guests absolutely love the entertainment suites created by CineVerse. The quality is top-notch and has significantly enhanced our guest experience. Highly recommended!",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBidXNpbmVzcyUyMG1hbnxlbnwxfHx8fDE3NTg3MzAyNzB8MA&ixlib=rb-4.1.0&q=80&w=400",
      video: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      project: "Hotel Entertainment Suite"
    },
    {
      name: "Dr. Neha Agarwal",
      role: "Medical Practice Owner",
      company: "Agarwal Clinic",
      location: "Bangalore",
      rating: 5,
      text: "The team at CineVerse created a beautiful entertainment area in our clinic's waiting room. Patients love it, and it has made waiting times much more pleasant. Excellent service!",
      image: "https://images.unsplash.com/photo-1594824388060-2739a0fe4d3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMGRvY3RvcnxlbnwxfHx8fDE3NTg3MzAyNzN8MA&ixlib=rb-4.1.0&q=80&w=400",
      video: "https://sample-videos.com/zip/10/mp4/SampleVideo_640x360_1mb.mp4",
      project: "Medical Practice Cinema"
    }
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    setPlayingVideo(null)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setPlayingVideo(null)
  }

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#CEA465]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#CEA465]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white">
            What Our <span className="text-[#CEA465]">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Real stories from real people who've experienced the magic of CineVerse
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Main Testimonial */}
          <motion.div
            key={currentTestimonial}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl">
              <CardContent className="p-8 space-y-6">
                {/* Quote Icon */}
                <Quote className="w-12 h-12 text-[#CEA465] opacity-50" />

                {/* Rating */}
                <div className="flex items-center space-x-1">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-lg text-white leading-relaxed">
                  "{testimonials[currentTestimonial].text}"
                </blockquote>

                {/* Client Info */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <ImageWithFallback 
                      src={testimonials[currentTestimonial].image}
                      alt={testimonials[currentTestimonial].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{testimonials[currentTestimonial].name}</h4>
                    <p className="text-gray-300 text-sm">{testimonials[currentTestimonial].role}</p>
                    <p className="text-gray-400 text-xs">{testimonials[currentTestimonial].company} • {testimonials[currentTestimonial].location}</p>
                  </div>
                </div>

                {/* Project Badge */}
                <div className="inline-flex items-center px-4 py-2 bg-[#CEA465]/20 border border-[#CEA465]/30 rounded-full text-[#CEA465]">
                  <span className="text-sm">{testimonials[currentTestimonial].project}</span>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <div className="flex space-x-4">
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={prevTestimonial}
                  className="border-gray-400 bg-white text-black hover:bg-gray-100 hover:border-gray-500"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={nextTestimonial}
                  className="border-gray-400 bg-white text-black hover:bg-gray-100 hover:border-gray-500"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>

              {/* Dots Indicator */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentTestimonial(index)
                      setPlayingVideo(null)
                    }}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentTestimonial ? 'bg-[#CEA465] w-8' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Video Testimonial */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-black">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative aspect-video"
                >
                  {playingVideo === currentTestimonial ? (
                    <video 
                      className="w-full h-full object-cover"
                      autoPlay
                      muted
                      loop
                      controls
                    >
                      <source src={testimonials[currentTestimonial].video} type="video/mp4" />
                    </video>
                  ) : (
                    <>
                      <ImageWithFallback 
                        src={testimonials[currentTestimonial].image}
                        alt={`${testimonials[currentTestimonial].name} testimonial`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setPlayingVideo(currentTestimonial)}
                          className="w-20 h-20 bg-[#CEA465] rounded-full flex items-center justify-center shadow-lg hover:bg-[#B8935A] transition-colors"
                        >
                          <Play className="w-8 h-8 text-white fill-current ml-1" />
                        </motion.button>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Video Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-white font-semibold mb-1">Client Testimonial Video</h3>
                <p className="text-gray-300 text-sm">{testimonials[currentTestimonial].name} shares their experience</p>
              </div>
            </div>

            {/* Video Controls */}
            {playingVideo === currentTestimonial && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -bottom-16 left-1/2 transform -translate-x-1/2"
              >
                <Button
                  onClick={() => setPlayingVideo(null)}
                  variant="outline"
                  className="border-gray-400 bg-white text-black hover:bg-gray-100 hover:border-gray-500"
                >
                  <Pause className="w-4 h-4 mr-2" />
                  Stop Video
                </Button>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-white/20"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">500+</div>
            <div className="text-gray-400">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">4.8★</div>
            <div className="text-gray-400">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">50+</div>
            <div className="text-gray-400">Cities Covered</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">100%</div>
            <div className="text-gray-400">Satisfaction Rate</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}