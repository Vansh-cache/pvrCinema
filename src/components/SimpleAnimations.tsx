import { motion } from 'motion/react'
import { ReactNode } from 'react'
import { useMobile } from '../hooks/useMobile'

interface FadeInProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function FadeIn({ children, className = '', delay = 0 }: FadeInProps) {
  const isMobile = useMobile()
  
  return (
    <motion.div
      initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: isMobile ? 0.2 : 0.4, 
        delay: isMobile ? delay * 0.5 : delay, 
        ease: "easeOut" 
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface StaggerProps {
  children: ReactNode[]
  className?: string
  itemClassName?: string
}

export function Stagger({ children, className = '', itemClassName = '' }: StaggerProps) {
  const isMobile = useMobile()
  
  return (
    <div className={className}>
      {children.map((child, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: isMobile ? 5 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ 
            duration: isMobile ? 0.15 : 0.3, 
            delay: isMobile ? index * 0.05 : index * 0.1, 
            ease: "easeOut" 
          }}
          className={itemClassName}
        >
          {child}
        </motion.div>
      ))}
    </div>
  )
}