'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setIsVisible(false), 500)
          return 100
        }
        return prev + Math.random() * 10
      })
    }, 100)

    return () => clearInterval(interval)
  }, [])

  if (!isVisible) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ 
          opacity: 0,
          transition: { duration: 0.8, ease: 'easeInOut' }
        }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black"
      >
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="mb-8"
          >
            <div className="text-6xl font-bold gradient-text">TRYXNEXO</div>
            <div className="text-sm text-gray-400 mt-2">FREE FIRE ESPORTS CREATOR</div>
          </motion.div>

          <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden mx-auto mb-2">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: progress / 100 }}
              transition={{ duration: 0.3 }}
              className="h-full bg-gradient-to-r from-electric-400 to-neon-purple rounded-full"
            />
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-sm text-gray-400"
          >
            {Math.round(progress)}%
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 1 }}
            className="absolute inset-0 pointer-events-none"
          >
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-electric-400 rounded-full opacity-60 animate-pulse" />
            <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-neon-purple rounded-full opacity-60 animate-pulse" />
            <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-neon-green rounded-full opacity-40 animate-ping" />
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}