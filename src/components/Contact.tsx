import { motion } from 'motion/react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'
import { FadeIn } from './SimpleAnimations'

export default function Contact() {
  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: "+91 1800-000-PVRC",
      subtext: "Available 24/7 for support"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: "virtual@pvrcinemas.com",
      subtext: "Get response within 24 hours"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "PVR Corporate Office, Mumbai",
      subtext: "Schedule an appointment"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: "Mon - Sat: 9AM - 8PM",
      subtext: "Sunday: 10AM - 6PM"
    }
  ]

  const benefits = [
    "Free consultation and space assessment",
    "Custom design proposal with 3D visualization",
    "Professional installation by certified technicians",
    "Comprehensive warranty and support package",
    "Flexible financing options available"
  ]

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Get in <span className="text-red-600">Touch</span>
          </h2>
          <div className="space-y-3">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-2xl text-red-600 font-semibold italic"
            >
              "Don se friendship karni hai to ek hi shart hai... Trust!" 🎬
            </motion.p>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Just like Shah Rukh Khan's iconic dialogue, trust is the foundation of every great partnership. Ready to create your cinematic masterpiece? Let's connect and bring the PVR experience to your space!
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Card className="border-0 shadow-xl">
              <CardHeader className="pb-6">
                <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                <p className="text-gray-600">Fill out the form below and we'll get back to you within 24 hours.</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Full Name *</label>
                    <Input placeholder="Enter your full name" className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Email Address *</label>
                    <Input type="email" placeholder="Enter your email" className="h-12" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Phone Number *</label>
                    <Input type="tel" placeholder="Enter your phone number" className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Project Type</label>
                    <select className="w-full h-12 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500">
                      <option>Select project type</option>
                      <option>Home Theatre</option>
                      <option>Corporate Space</option>
                      <option>Hotel/Hospitality</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Project Details *</label>
                  <Textarea 
                    placeholder="Tell us about your space, requirements, and vision for your virtual theatre..."
                    className="min-h-32"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <input type="checkbox" className="mt-1 w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500" />
                    <label className="text-sm text-gray-600">
                      I agree to receive communications about PVR Virtual products and services. You can unsubscribe at any time.
                    </label>
                  </div>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 h-12 text-lg">
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  viewport={{ once: true }}
                >
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <info.icon className="w-6 h-6 text-red-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">{info.title}</h3>
                          <p className="text-gray-900 mb-1">{info.details}</p>
                          <p className="text-sm text-gray-600">{info.subtext}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Benefits */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Card className="border-0 shadow-lg bg-gradient-to-br from-red-50 to-orange-50">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">What You Get</h3>
                  <div className="space-y-3">
                    {benefits.map((benefit, index) => (
                      <motion.div
                        key={index}
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-start space-x-3"
                      >
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Contact Button */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <Button className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 h-12">
                <Phone className="w-5 h-5 mr-2" />
                Call Now for Immediate Assistance
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}