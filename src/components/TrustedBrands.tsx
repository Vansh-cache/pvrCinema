import { motion } from 'motion/react'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { FadeIn } from './SimpleAnimations'

const brands = [
  {
    name: "Microsoft",
    logo: "https://images.unsplash.com/photo-1580422605366-cfb9b577b361?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBsb2dvJTIwYnJhbmR8ZW58MXx8fHwxNzU4Nzc4NjM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "Google",
    logo: "https://images.unsplash.com/photo-1658204191944-374e8115a2de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wYW55JTIwbG9nbyUyMGRlc2lnbnxlbnwxfHx8fDE3NTg3NjkyNzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "Apple",
    logo: "https://images.unsplash.com/photo-1622465911368-72162f8da3e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGJyYW5kJTIwbG9nb3xlbnwxfHx8fDE3NTg3Nzg2Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "Amazon",
    logo: "https://images.unsplash.com/photo-1661347998996-dcf102498c63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY29tcGFueSUyMGxvZ298ZW58MXx8fHwxNzU4Nzc4NjM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "Marriott",
    logo: "https://images.unsplash.com/photo-1588532242026-01df5951f6f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGJyYW5kJTIwbG9nb3xlbnwxfHx8fDE3NTg3Nzg2Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "Tesla",
    logo: "https://images.unsplash.com/photo-1622465911368-72162f8da3e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBidWlsZGluZyUyMGxvZ298ZW58MXx8fHwxNzU4Nzc4NjM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "InnovateCorp",
    logo: "https://images.unsplash.com/photo-1697295774731-f29bd48664ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwY29tcGFueSUyMGxvZ298ZW58MXx8fHwxNzU4Njc2NjQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "Enterprise Solutions",
    logo: "https://images.unsplash.com/photo-1645887147387-edaeb216a104?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnRlcnByaXNlJTIwYnJhbmQlMjBsb2dvfGVufDF8fHx8MTc1ODc3OTgzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "TechNova",
    logo: "https://images.unsplash.com/photo-1692372374563-9ab54f303b7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwc3RhcnR1cCUyMGxvZ298ZW58MXx8fHwxNzU4Nzc5ODM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "FinancePlus",
    logo: "https://images.unsplash.com/photo-1693801873650-b1091c25abbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNlJTIwY29tcGFueSUyMGxvZ298ZW58MXx8fHwxNzU4Nzc5ODM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "RetailMax",
    logo: "https://images.unsplash.com/photo-1758467700789-d6f49099c884?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBicmFuZCUyMGxvZ298ZW58MXx8fHwxNzU4Nzc5ODQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "AutoDrive",
    logo: "https://images.unsplash.com/photo-1622393876285-31fde43b3d9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbW90aXZlJTIwYnJhbmQlMjBsb2dvfGVufDF8fHx8MTc1ODc3OTg0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "HealthFirst",
    logo: "https://images.unsplash.com/photo-1636249253913-40e83d5423e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwY29tcGFueSUyMGxvZ298ZW58MXx8fHwxNzU4NzQxOTg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "MediaStream",
    logo: "https://images.unsplash.com/photo-1758665910380-58d5afe9345c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpYSUyMGNvbXBhbnklMjBsb2dvfGVufDF8fHx8MTc1ODc3OTg0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "SecureShield",
    logo: "https://images.unsplash.com/photo-1654362238150-5616adaacc87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnN1cmFuY2UlMjBicmFuZCUyMGxvZ298ZW58MXx8fHwxNzU4Nzc5ODQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "BuildPro",
    logo: "https://images.unsplash.com/photo-1581626216082-f8497d54e0a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBjb21wYW55JTIwbG9nb3xlbnwxfHx8fDE3NTg3MDI3MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "FreshBites",
    logo: "https://images.unsplash.com/photo-1553835973-dec43bfddbeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwYnJhbmQlMjBsb2dvfGVufDF8fHx8MTc1ODc3OTg0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "WanderLust",
    logo: "https://images.unsplash.com/photo-1581626216082-f8497d54e0a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBjb21wYW55JTIwbG9nb3xlbnwxfHx8fDE3NTg3MDI2MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "EduTech",
    logo: "https://images.unsplash.com/photo-1646902089291-a103f19ee8cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBjb21wYW55JTIwbG9nb3xlbnwxfHx8fDE3NTg3Nzk4NDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "PowerGen",
    logo: "https://images.unsplash.com/photo-1695381517092-4ce2bb9569e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmVyZ3klMjBjb21wYW55JTIwbG9nb3xlbnwxfHx8fDE3NTg3Nzk4NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "PharmaCare",
    logo: "https://images.unsplash.com/photo-1705988142466-e468bc654eeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjZXV0aWNhbCUyMGxvZ298ZW58MXx8fHwxNzU4Nzc5ODQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "SportZone",
    logo: "https://images.unsplash.com/photo-1674978037981-fef8cbf2b3a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBicmFuZCUyMGxvZ298ZW58MXx8fHwxNzU4NzQ4MDE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "StyleHub",
    logo: "https://images.unsplash.com/photo-1618329918461-51bb072e0ea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYnJhbmQlMjBsb2dvfGVufDF8fHx8MTc1ODcwNzc0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "LuxeLife",
    logo: "https://images.unsplash.com/photo-1654021611169-74bec654361b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBicmFuZCUyMGxvZ298ZW58MXx8fHwxNzU4Nzc5ODQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
]

// Create enough duplicates for seamless infinite scroll
const duplicatedBrands = [...brands, ...brands]

export default function TrustedBrands() {
  return (
    <section className="relative py-16 lg:py-24 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <div className="container mx-auto px-4">
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
              Trusted by 
            </span>{" "}
            <span className="text-gray-900">
              Leading Brands
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join hundreds of premium organizations who have transformed their spaces with our cinema solutions
          </p>
        </FadeIn>

        {/* Infinite Scrolling Logo Container */}
        <div className="relative">
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>
          
          {/* Scrolling container */}
          <div className="flex overflow-hidden">
            <motion.div
              className="flex gap-12 md:gap-16 lg:gap-20"
              animate={{
                x: [0, "-50%"]
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ width: 'max-content' }}
            >
              {duplicatedBrands.map((brand, index) => (
                <div
                  key={`${brand.name}-${index}`}
                  className="flex-shrink-0 flex items-center justify-center group"
                >
                  <div className="relative w-32 h-20 md:w-40 md:h-24 lg:w-48 lg:h-28 transition-all duration-300 group-hover:scale-110">
                    <ImageWithFallback
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      className="w-full h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300 mix-blend-multiply"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Stats section */}
        <FadeIn className="mt-16 pt-16 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-2xl md:text-3xl mb-2 text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">500+</div>
              <div className="text-sm text-gray-600">Projects Completed</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl mb-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">50+</div>
              <div className="text-sm text-gray-600">Cities Served</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl mb-2 text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-500">98%</div>
              <div className="text-sm text-gray-600">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl mb-2 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">24/7</div>
              <div className="text-sm text-gray-600">Support Available</div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}