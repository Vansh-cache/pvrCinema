import { motion } from 'motion/react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { ReactNode } from 'react'

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  animation?: 'fade' | 'slideUp' | 'slideLeft' | 'slideRight' | 'scale' | 'slideDown'
  delay?: number
  duration?: number
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

const animationVariants = {
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  },
  slideUp: {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  },
  slideDown: {
    hidden: { opacity: 0, y: -60 },
    visible: { opacity: 1, y: 0 }
  },
  slideLeft: {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 }
  },
  slideRight: {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 }
  },
  scale: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  }
}

export function AnimatedSection({
  children,
  className = '',
  animation = 'slideUp',
  delay = 0,
  duration = 0.6,
  threshold = 0.1,
  rootMargin = '0px 0px -50px 0px',
  triggerOnce = true
}: AnimatedSectionProps) {
  const { elementRef, isInView } = useScrollAnimation({
    threshold,
    rootMargin,
    triggerOnce,
    delay
  })

  const variants = animationVariants[animation]

  return (
    <motion.div
      ref={elementRef}
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={{
        duration,
        ease: [0.25, 0.1, 0.25, 1],
        type: "tween"
      }}
    >
      {children}
    </motion.div>
  )
}

interface StaggeredGridProps {
  children: ReactNode[]
  className?: string
  itemClassName?: string
  staggerDelay?: number
  animation?: 'fade' | 'slideUp' | 'slideLeft' | 'slideRight' | 'scale'
  threshold?: number
}

export function StaggeredGrid({
  children,
  className = '',
  itemClassName = '',
  staggerDelay = 100,
  animation = 'slideUp',
  threshold = 0.1
}: StaggeredGridProps) {
  const { elementRef, isInView } = useScrollAnimation({
    threshold,
    triggerOnce: true
  })

  const variants = animationVariants[animation]

  return (
    <div ref={elementRef} className={className}>
      {children.map((child, index) => (
        <motion.div
          key={index}
          className={itemClassName}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={variants}
          transition={{
            duration: 0.5,
            delay: isInView ? index * (staggerDelay / 1000) : 0,
            ease: [0.25, 0.1, 0.25, 1]
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  )
}