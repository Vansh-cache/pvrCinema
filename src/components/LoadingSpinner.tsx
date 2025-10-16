import { motion } from 'motion/react'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function LoadingSpinner({ size = 'md', className = '' }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8', 
    lg: 'w-12 h-12'
  }

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <motion.div
        className={`${sizeClasses[size]} border-2 border-red-200 border-t-red-600 rounded-full`}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </div>
  )
}

export function SectionLoadingPlaceholder({ title }: { title?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="py-20 flex flex-col items-center justify-center space-y-6"
    >
      <LoadingSpinner size="lg" />
      {title && (
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 text-lg"
        >
          Loading {title}...
        </motion.p>
      )}
      
      {/* Skeleton content */}
      <div className="w-full max-w-4xl mx-auto px-6 space-y-4">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '60%' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-8 bg-gray-200 rounded mx-auto"
        />
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '40%' }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="h-4 bg-gray-200 rounded mx-auto"
        />
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              className="bg-gray-100 rounded-lg p-6 space-y-3"
            >
              <div className="w-12 h-12 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded w-full"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}