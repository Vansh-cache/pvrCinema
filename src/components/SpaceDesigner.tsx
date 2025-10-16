import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog'
import { Separator } from './ui/separator'
import { Ruler, Home, Building2, Hotel, Calculator, ArrowRight, CheckCircle, Star, X, Zap, Shield, Headphones, Sofa, Film, Settings, Phone } from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'

interface RoomDimensions {
  length: string
  width: string
  height: string
  roomType: string
  budget: string
}

interface Suggestion {
  id: string
  title: string
  description: string
  features: string[]
  screenSize: string
  seatingCapacity: string
  estimatedCost: string
  layout: string
  image: string
  suitability: number
}

const roomTypes = [
  { value: 'home', label: 'Home Theater Room', icon: Home },
  { value: 'office', label: 'Office Conference Room', icon: Building2 },
  { value: 'hotel', label: 'Hotel Suite', icon: Hotel },
  { value: 'lounge', label: 'Corporate Lounge', icon: Building2 }
]

const budgetRanges = [
  { value: 'basic', label: '₹2-5 Lakhs (Basic Setup)' },
  { value: 'premium', label: '₹5-10 Lakhs (Premium Setup)' },
  { value: 'luxury', label: '₹10-25 Lakhs (Luxury Setup)' },
  { value: 'ultra', label: '₹25+ Lakhs (Ultra Premium)' }
]

export default function SpaceDesigner() {
  const [dimensions, setDimensions] = useState<RoomDimensions>({
    length: '',
    width: '',
    height: '',
    roomType: '',
    budget: ''
  })

  const [suggestions, setSuggestions] = useState<Suggestion[]>([])
  const [isCalculating, setIsCalculating] = useState(false)
  const [selectedSuggestion, setSelectedSuggestion] = useState<Suggestion | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const generateSuggestions = () => {
    const { length, width, height, roomType, budget } = dimensions
    const l = parseFloat(length)
    const w = parseFloat(width)
    const h = parseFloat(height)

    if (!l || !w || !h || !roomType || !budget) return []

    const area = l * w
    const volume = l * w * h

    const suggestions: Suggestion[] = []

    // Small space (< 120 sq ft)
    if (area < 120) {
      suggestions.push({
        id: 'compact',
        title: 'Compact Cinema Setup',
        description: 'Perfect for intimate viewing experiences in smaller spaces',
        features: ['55-65" 4K Display', '5.1 Surround Sound', 'Compact Seating for 2-4', 'Smart Lighting Control'],
        screenSize: '55-65 inches',
        seatingCapacity: '2-4 people',
        estimatedCost: budget === 'basic' ? '₹2-3.5L' : budget === 'premium' ? '₹3.5-6L' : '₹6-12L',
        layout: 'Wall-mounted display with compact furniture arrangement',
        image: 'https://images.unsplash.com/photo-1669301048918-6ca9a3cd39c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMGhvbWUlMjB0aGVhdGVyJTIwc2V0dXAlMjBjb21wYWN0fGVufDF8fHx8MTc1ODg2NTMwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        suitability: 85
      })
    }

    // Medium space (120-250 sq ft)
    if (area >= 120 && area < 250) {
      suggestions.push({
        id: 'standard',
        title: 'Standard Home Theater',
        description: 'Balanced setup with great audio-visual experience',
        features: ['75-85" 4K Display', '7.1 Surround Sound', 'Recliner Seating for 4-6', 'Acoustic Treatment', 'Smart Home Integration'],
        screenSize: '75-85 inches',
        seatingCapacity: '4-6 people',
        estimatedCost: budget === 'basic' ? '₹3-5L' : budget === 'premium' ? '₹5-8L' : '₹8-15L',
        layout: 'Central screen placement with tiered seating arrangement',
        image: 'https://images.unsplash.com/photo-1679322252828-d9dc50e83e12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJ0b29uJTIwY2luZW1hJTIwcm9vbSUyMGhvbWUlMjB0aGVhdGVyJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc1ODg2NTI5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        suitability: 90
      })
    }

    // Large space (250+ sq ft)
    if (area >= 250) {
      suggestions.push({
        id: 'premium',
        title: 'Premium Cinema Experience',
        description: 'Ultimate entertainment setup with commercial-grade equipment',
        features: ['100-120" Projection System', '9.2 Dolby Atmos', 'Luxury Seating for 6-10', 'Full Acoustic Design', 'Climate Control', 'Concession Area'],
        screenSize: '100-120 inches',
        seatingCapacity: '6-10 people',
        estimatedCost: budget === 'basic' ? '₹5-8L' : budget === 'premium' ? '₹8-15L' : '₹15-30L',
        layout: 'Theater-style layout with stadium seating',
        image: 'https://images.unsplash.com/photo-1743685889437-210ad44b6c5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjaW5lbWElMjByb29tJTIwZGVzaWduJTIwbHV4dXJ5fGVufDF8fHx8MTc1ODg2NTMwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        suitability: 95
      })
    }

    // High ceiling bonus
    if (h >= 12) {
      suggestions.forEach(suggestion => {
        suggestion.features.push('Enhanced Ceiling Acoustics')
        suggestion.suitability += 5
      })
    }

    // Room type specific adjustments
    if (roomType === 'office') {
      suggestions.forEach(suggestion => {
        suggestion.features.push('Professional AV Control System')
        suggestion.description += ' - Perfect for presentations and team events'
      })
    }

    return suggestions.slice(0, 2) // Return top 2 suggestions
  }

  const handleCalculate = () => {
    setIsCalculating(true)
    setTimeout(() => {
      const newSuggestions = generateSuggestions()
      setSuggestions(newSuggestions)
      setIsCalculating(false)
    }, 1500)
  }

  const canCalculate = dimensions.length && dimensions.width && dimensions.height && dimensions.roomType && dimensions.budget

  const handleGetQuote = (suggestion: Suggestion) => {
    setSelectedSuggestion(suggestion)
    setIsModalOpen(true)
  }

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zM10 50c11.046 0 20-8.954 20-20s-8.954-20-20-20-20 8.954-20 20 8.954 20 20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-red-100 rounded-full text-red-700 mb-6">
            <Calculator className="w-4 h-4 mr-2" />
            <span className="text-sm">Space Planning Tool</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500">
              Design Your Perfect
            </span>{' '}
            <span className="text-gray-900">Cinema Space</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Enter your room dimensions and get personalized recommendations for your ideal PVR cinema setup. 
            Our AI-powered tool suggests the best configuration for your space and budget.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Input Form */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Ruler className="w-5 h-5 text-red-600" />
                  Room Specifications
                </CardTitle>
                <CardDescription>
                  Provide your space details for customized recommendations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Dimensions */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Length (ft)</label>
                    <Input
                      type="number"
                      placeholder="12"
                      value={dimensions.length}
                      onChange={(e) => setDimensions({ ...dimensions, length: e.target.value })}
                      className="bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Width (ft)</label>
                    <Input
                      type="number"
                      placeholder="10"
                      value={dimensions.width}
                      onChange={(e) => setDimensions({ ...dimensions, width: e.target.value })}
                      className="bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Height (ft)</label>
                    <Input
                      type="number"
                      placeholder="9"
                      value={dimensions.height}
                      onChange={(e) => setDimensions({ ...dimensions, height: e.target.value })}
                      className="bg-white"
                    />
                  </div>
                </div>

                {/* Room Type */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Room Type</label>
                  <Select value={dimensions.roomType} onValueChange={(value) => setDimensions({ ...dimensions, roomType: value })}>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Select room type" />
                    </SelectTrigger>
                    <SelectContent>
                      {roomTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center gap-2">
                            <type.icon className="w-4 h-4" />
                            {type.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Budget */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Budget Range</label>
                  <Select value={dimensions.budget} onValueChange={(value) => setDimensions({ ...dimensions, budget: value })}>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      {budgetRanges.map((range) => (
                        <SelectItem key={range.value} value={range.value}>
                          {range.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Calculate Button */}
                <Button
                  onClick={handleCalculate}
                  disabled={!canCalculate || isCalculating}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-lg"
                >
                  {isCalculating ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                      />
                      Calculating...
                    </>
                  ) : (
                    <>
                      Get Design Suggestions
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {suggestions.length === 0 ? (
              <Card className="shadow-xl border-0 bg-gradient-to-br from-gray-100 to-gray-50">
                <CardContent className="p-12 text-center">
                  <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <Calculator className="w-10 h-10 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">Ready to Design?</h3>
                  <p className="text-gray-500">
                    Fill in your room specifications to get personalized cinema setup recommendations.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Recommended Setups</h3>
                </div>
                
                {suggestions.map((suggestion, index) => (
                  <motion.div
                    key={suggestion.id}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.2 }}
                  >
                    <Card className="shadow-xl border-0 bg-white overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                      <div className="relative h-48">
                        <ImageWithFallback
                          src={suggestion.image}
                          alt={suggestion.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-green-600 text-white">
                            <Star className="w-3 h-3 mr-1" />
                            {suggestion.suitability}% Match
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="text-lg font-semibold text-gray-900">{suggestion.title}</h4>
                          <Badge variant="outline" className="text-red-600 border-red-200">
                            {suggestion.estimatedCost}
                          </Badge>
                        </div>
                        <p className="text-gray-600 mb-4">{suggestion.description}</p>
                        
                        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                          <div>
                            <span className="text-gray-500">Screen Size:</span>
                            <p className="font-medium">{suggestion.screenSize}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Seating:</span>
                            <p className="font-medium">{suggestion.seatingCapacity}</p>
                          </div>
                        </div>

                        <div className="mb-4">
                          <h5 className="text-sm font-medium text-gray-700 mb-2">Key Features:</h5>
                          <div className="flex flex-wrap gap-2">
                            {suggestion.features.map((feature, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <Button 
                          className="w-full bg-red-600 hover:bg-red-700 text-white"
                          onClick={() => handleGetQuote(suggestion)}
                        >
                          Get Detailed Quote
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Bottom CTA */}
        {suggestions.length > 0 && (
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center mt-16"
          >
            <Card className="shadow-xl border-0 bg-gradient-to-r from-red-600 to-orange-600 text-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-2">Ready to Bring Your Vision to Life?</h3>
                <p className="text-red-100 mb-6">
                  Schedule a free consultation with our cinema design experts to refine your setup and get started.
                </p>
                <Button className="bg-white text-red-600 hover:bg-gray-100">
                  Book Free Consultation
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Detailed Quote Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          {selectedSuggestion && (
            <div className="space-y-6">
              {/* Header */}
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-orange-500 rounded-full flex items-center justify-center">
                    <Film className="w-5 h-5 text-white" />
                  </div>
                  {selectedSuggestion.title}
                </DialogTitle>
                <DialogDescription className="text-lg text-gray-600">
                  Complete design breakdown and implementation plan for your space
                </DialogDescription>
              </DialogHeader>

              {/* Visual Section */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="relative rounded-xl overflow-hidden">
                    <ImageWithFallback
                      src={selectedSuggestion.image}
                      alt={selectedSuggestion.title}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-green-600 text-white">
                        <Star className="w-3 h-3 mr-1" />
                        {selectedSuggestion.suitability}% Perfect Match
                      </Badge>
                    </div>
                  </div>
                  
                  {/* Blueprint visualization */}
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Settings className="w-4 h-4 text-blue-600" />
                      Room Layout Plan
                    </h4>
                    <div className="relative">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1721244654346-9be0c0129e36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjByb29tJTIwYmx1ZXByaW50JTIwZGVzaWduJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc1ODg2NTMwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt="Room blueprint"
                        className="w-full h-32 object-cover rounded-lg opacity-75"
                      />
                      <div className="absolute inset-0 bg-blue-600/10 rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <p className="text-sm font-medium text-blue-800">
                            {dimensions.length}' × {dimensions.width}' × {dimensions.height}'
                          </p>
                          <p className="text-xs text-blue-600">Optimized Layout</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Specifications */}
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-red-50 to-orange-50 p-4 rounded-xl border border-red-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Film className="w-4 h-4 text-red-600" />
                        <span className="text-sm font-medium text-gray-700">Screen Size</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{selectedSuggestion.screenSize}</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Sofa className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-gray-700">Seating</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{selectedSuggestion.seatingCapacity}</p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-yellow-50 to-amber-50 p-6 rounded-xl border border-yellow-200">
                    <div className="flex items-center gap-2 mb-3">
                      <Calculator className="w-5 h-5 text-yellow-600" />
                      <span className="font-semibold text-gray-900">Investment Range</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900 mb-2">{selectedSuggestion.estimatedCost}</p>
                    <p className="text-sm text-gray-600">Includes installation, equipment, and 2-year warranty</p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-blue-600" />
                      Premium Features Included
                    </h4>
                    <div className="grid gap-2">
                      {selectedSuggestion.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                          <span className="text-sm font-medium text-gray-800">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Implementation Timeline */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                  <Settings className="w-4 h-4 text-indigo-600" />
                  Implementation Process
                </h4>
                <div className="grid md:grid-cols-4 gap-4">
                  {[
                    { step: '1', title: 'Site Survey', desc: 'Detailed measurement & assessment', days: '1-2 days' },
                    { step: '2', title: 'Design Phase', desc: 'Custom layout & equipment selection', days: '3-5 days' },
                    { step: '3', title: 'Installation', desc: 'Professional setup & configuration', days: '2-4 days' },
                    { step: '4', title: 'Training', desc: 'Complete system walkthrough', days: '1 day' }
                  ].map((phase, index) => (
                    <div key={index} className="text-center p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-200">
                      <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-sm mx-auto mb-2">
                        {phase.step}
                      </div>
                      <h5 className="font-semibold text-gray-900 text-sm mb-1">{phase.title}</h5>
                      <p className="text-xs text-gray-600 mb-2">{phase.desc}</p>
                      <Badge variant="outline" className="text-xs">{phase.days}</Badge>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* What's Included */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-600" />
                  What's Included in Your Package
                </h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-3">
                    <h5 className="font-medium text-gray-800 text-sm">🎬 Equipment</h5>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Premium display/projector</li>
                      <li>• High-end audio system</li>
                      <li>• Smart control systems</li>
                      <li>• All cables & accessories</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h5 className="font-medium text-gray-800 text-sm">🔧 Services</h5>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Professional installation</li>
                      <li>• Custom calibration</li>
                      <li>• System integration</li>
                      <li>• User training session</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h5 className="font-medium text-gray-800 text-sm">🛡️ Warranty & Support</h5>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• 2-year comprehensive warranty</li>
                      <li>• 24/7 technical support</li>
                      <li>• Free annual maintenance</li>
                      <li>• Lifetime software updates</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button 
                  className="flex-1 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white"
                  onClick={() => {
                    const contactSection = document.getElementById('contact')
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: 'smooth' })
                      setIsModalOpen(false)
                    }
                  }}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Schedule Site Visit
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
                  onClick={() => setIsModalOpen(false)}
                >
                  Save & Compare Options
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200 text-center">
                <div className="flex items-center justify-center gap-4 text-sm text-green-800">
                  <div className="flex items-center gap-1">
                    <Shield className="w-4 h-4" />
                    <span>PVR Certified</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    <span>500+ Happy Clients</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    <span>100% Satisfaction</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}