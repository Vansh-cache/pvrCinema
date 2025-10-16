import { useEffect, useRef, useState } from 'react'

interface UseScrollAnimationOptions {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
  delay?: number
}

export function useScrollAnimation(options: UseScrollAnimationOptions = {}) {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -100px 0px',
    triggerOnce = true,
    delay = 0
  } = options

  const [isInView, setIsInView] = useState(false)
  const [hasTriggered, setHasTriggered] = useState(false)
  const elementRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setIsInView(true)
      setHasTriggered(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delay > 0) {
            setTimeout(() => {
              setIsInView(true)
              if (triggerOnce) setHasTriggered(true)
            }, delay)
          } else {
            setIsInView(true)
            if (triggerOnce) setHasTriggered(true)
          }
        } else if (!triggerOnce && !hasTriggered) {
          setIsInView(false)
        }
      },
      {
        threshold,
        rootMargin
      }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [threshold, rootMargin, triggerOnce, delay, hasTriggered])

  return {
    elementRef,
    isInView,
    hasTriggered
  }
}

export function useStaggeredAnimation(
  count: number, 
  options: UseScrollAnimationOptions & { staggerDelay?: number } = {}
) {
  const { staggerDelay = 100, ...scrollOptions } = options
  const { elementRef, isInView } = useScrollAnimation(scrollOptions)
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())

  useEffect(() => {
    if (isInView) {
      const timeouts: NodeJS.Timeout[] = []
      
      for (let i = 0; i < count; i++) {
        const timeout = setTimeout(() => {
          setVisibleItems(prev => new Set([...prev, i]))
        }, i * staggerDelay)
        timeouts.push(timeout)
      }

      return () => timeouts.forEach(clearTimeout)
    }
  }, [isInView, count, staggerDelay])

  return {
    elementRef,
    isInView,
    visibleItems,
    isItemVisible: (index: number) => visibleItems.has(index)
  }
}