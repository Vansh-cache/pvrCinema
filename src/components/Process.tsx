import { motion } from 'motion/react'
import { Button } from './ui/button'
import { CheckCircle, ArrowRight, Phone, Ruler, Wrench, Star } from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { FadeIn } from './SimpleAnimations'

export default function Process() {
  const steps = [
    {
      icon: <Phone className="w-8 h-8 text-white" />,
      title: "Free Consultation",
      description: "Schedule a free consultation with our cinema experts. We'll discuss your vision, space, and budget requirements.",
      duration: "30 mins",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Ruler className="w-8 h-8 text-white" />,
      title: "Space Assessment",
      description: "Our technicians visit your location to measure, analyze acoustics, and create a customized design plan.",
      duration: "1-2 days",
      color: "from-green-500 to-green-600"
    },
    {
      icon: <Wrench className="w-8 h-8 text-white" />,
      title: "Professional Installation",
      description: "Expert installation with minimal disruption to your daily routine. We handle everything from A to Z.",
      duration: "15-45 days",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: <Star className="w-8 h-8 text-white" />,
      title: "Ready to Enjoy",
      description: "Complete testing, training, and handover. Your premium cinema experience is ready to create memories!",
      duration: "1 day",
      color: "from-red-500 to-red-600"
    }
  ]

  const features = [
    "Zero down payment options",
    "Insurance coverage included",
    "1-year comprehensive warranty",
    "Flexible EMI plans available",
    "Expert training included",
    "24/7 technical support"
  ]

  return (
    <section id="process" className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-red-50/30"></div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-20 w-64 h-64 bg-red-500/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 left-20 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            How <span className="text-red-600">CineVerse</span> Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From consultation to completion, we make creating your dream cinema experience seamless and stress-free.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Process Steps */}
          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="flex items-start space-x-6">
                  {/* Step Icon */}
                  <div className={`relative flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                    {step.icon}
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center border-2 border-gray-200">
                      <span className="text-xs font-bold text-gray-700">{index + 1}</span>
                    </div>
                  </div>

                  {/* Step Content */}
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
                        {step.title}
                      </h3>
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                        {step.duration}
                      </span>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-8 top-16 w-0.5 h-8 bg-gradient-to-b from-gray-300 to-transparent"></div>
                )}
              </motion.div>
            ))}

            {/* Features Grid */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mt-12 p-6 bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl border border-red-100"
            >
              <h4 className="text-lg font-semibold text-gray-900 mb-4">What's Included:</h4>
              <div className="grid md:grid-cols-2 gap-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Visual Section */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1710131459450-7c384b8be18f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob21lJTIwdGhlYXRlciUyMGNpbmVtYSUyMHJvb218ZW58MXx8fHwxNzU4NzI2MjczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Cinema installation process"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-xl font-semibold mb-2">Premium Installation</h3>
                <p className="text-gray-200">Professional setup with attention to every detail</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <div className="text-3xl font-bold text-red-600 mb-2">500+</div>
                <div className="text-gray-600">Successful Projects</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <div className="text-3xl font-bold text-red-600 mb-2">4.8★</div>
                <div className="text-gray-600">Customer Rating</div>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-r from-red-600 to-orange-600 p-8 rounded-2xl text-white text-center">
              <h3 className="text-xl font-semibold mb-3">Ready to Get Started?</h3>
              <p className="mb-6 opacity-90">
                Book your free consultation today and take the first step toward your dream cinema.
              </p>
              <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3">
                Schedule Free Consultation
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}