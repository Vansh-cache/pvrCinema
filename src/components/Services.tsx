import { motion } from 'motion/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Building2, Home, Hotel, Users, Wrench, Headphones } from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { FadeIn, Stagger } from './SimpleAnimations'

export default function Services() {
  const services = [
    {
      icon: Building2,
      title: "Corporate Spaces",
      description: "Transform your office meeting rooms and boardrooms into engaging presentation theatres for impactful business communications.",
      image: "https://images.unsplash.com/photo-1703355685952-03ed19f70f51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBtZWV0aW5nJTIwcm9vbXxlbnwxfHx8fDE3NTg3MTU3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: ["4K Projection Systems", "Surround Sound", "Video Conferencing", "Smart Controls"]
    },
    {
      icon: Home,
      title: "Private Residences",
      description: "Create the ultimate family entertainment space with premium cinema quality right in your home for memorable movie nights.",
      image: "https://images.unsplash.com/photo-1517486518908-97a5f91b325f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob21lJTIwdGhlYXRyZSUyMGNpbmVtYXxlbnwxfHx8fDE3NTg3Mjk1MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: ["Luxury Seating", "Dolby Atmos", "Ambient Lighting", "Climate Control"]
    },
    {
      icon: Hotel,
      title: "Hospitality Venues",
      description: "Elevate your hotel's guest experience with private screening rooms and premium entertainment facilities.",
      image: "https://images.unsplash.com/photo-1560703652-7838c2525e2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGx1eHVyeSUyMHN1aXRlfGVufDF8fHx8MTc1ODcyOTUzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: ["Guest Controls", "Content Library", "Flexible Layouts", "Maintenance Support"]
    }
  ]

  const additionalServices = [
    {
      icon: Wrench,
      title: "Installation & Setup",
      description: "Professional installation with minimal disruption to your space"
    },
    {
      icon: Users,
      title: "Custom Design",
      description: "Tailored solutions to match your specific requirements"
    },
    {
      icon: Headphones,
      title: "Ongoing Support",
      description: "24/7 technical support and regular maintenance services"
    }
  ]

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <FadeIn className="text-center space-y-4 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Our <span className="text-red-600">Blockbuster Offers..!!</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We specialize in creating bespoke virtual theatre experiences across different environments, 
            each tailored to your unique needs and space requirements.
          </p>
        </FadeIn>

        {/* Main Services Grid */}
        <Stagger
          className="grid lg:grid-cols-3 gap-8 mb-16"
        >
          {services.map((service, index) => 
            <div key={index} className="group">
              <Card className="h-full overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                
                <CardHeader className="space-y-3">
                  <CardTitle className="text-xl group-hover:text-red-600 transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-red-500 rounded-full mr-3 flex-shrink-0"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <Button variant="outline" className="w-full group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600 transition-all">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </Stagger>

        {/* Additional Services */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Complete Service Package</h3>
            <p className="text-gray-600">End-to-end solutions for your virtual theatre project</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center space-y-4 p-6 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                  <service.icon className="w-8 h-8 text-red-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">{service.title}</h4>
                  <p className="text-sm text-gray-600">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <Button className="bg-red-600 hover:bg-red-700 px-8 py-3">
              Get Started Today
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}