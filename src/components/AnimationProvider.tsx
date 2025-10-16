import { createContext, useContext, useEffect, useState } from 'react'

interface AnimationContextType {
  prefersReducedMotion: boolean
  isHighPerformance: boolean
  enableAnimations: boolean
}

const AnimationContext = createContext<AnimationContextType>({
  prefersReducedMotion: false,
  isHighPerformance: true,
  enableAnimations: true
})

export function useAnimationContext() {
  return useContext(AnimationContext)
}

interface AnimationProviderProps {
  children: React.ReactNode
}

export function AnimationProvider({ children }: AnimationProviderProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [isHighPerformance, setIsHighPerformance] = useState(true)

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches)
    }

    mediaQuery.addEventListener('change', handleChange)

    // Performance detection
    const detectPerformance = () => {
      // Check device capabilities
      const connection = (navigator as any).connection
      const isSlowNetwork = connection && 
        (connection.effectiveType === 'slow-2g' || 
         connection.effectiveType === '2g' || 
         connection.saveData)

      // Check device memory (if available)
      const deviceMemory = (navigator as any).deviceMemory
      const isLowMemory = deviceMemory && deviceMemory < 4

      // Check CPU performance
      const hardwareConcurrency = navigator.hardwareConcurrency || 4
      const isLowCPU = hardwareConcurrency < 4

      setIsHighPerformance(!isSlowNetwork && !isLowMemory && !isLowCPU)
    }

    detectPerformance()

    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  const enableAnimations = !prefersReducedMotion && isHighPerformance

  return (
    <AnimationContext.Provider value={{
      prefersReducedMotion,
      isHighPerformance,
      enableAnimations
    }}>
      {children}
    </AnimationContext.Provider>
  )
}