'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      })
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    const handleMouseEnter = () => {
      setIsVisible(true)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement

      const clickable =
        target.closest('button') ||
        target.closest('a') ||
        target.closest('[role="button"]') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('select')

      setIsHovering(!!clickable)
    }

    const handleMouseOut = () => {
      setIsHovering(false)
    }

    const style = document.createElement('style')
    style.innerHTML = `
      *{
        cursor:none !important;
      }
    `
    document.head.appendChild(style)

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)

      document.head.removeChild(style)
    }
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Main Cursor */}
      <motion.div
        className={`fixed top-0 left-0 rounded-full pointer-events-none mix-blend-difference z-[9999] ${
          isHovering
            ? 'w-6 h-6 bg-electric-400/80 border-2 border-electric-400'
            : 'w-4 h-4 bg-electric-400'
        }`}
        style={{ position: 'fixed' }}
        animate={{
          x: mousePosition.x - (isHovering ? 12 : 8),
          y: mousePosition.y - (isHovering ? 12 : 8),
        }}
        transition={{
          type: 'spring',
          stiffness: 350,
          damping: 25,
        }}
      />

      {/* Outer Ring */}
      <motion.div
        className={`fixed top-0 left-0 rounded-full border-2 border-electric-400 pointer-events-none z-[9999] ${
          isHovering ? 'opacity-100' : 'opacity-60'
        }`}
        style={{
          position: 'fixed',
          width: isHovering ? 40 : 32,
          height: isHovering ? 40 : 32,
        }}
        animate={{
          x: mousePosition.x - (isHovering ? 20 : 16),
          y: mousePosition.y - (isHovering ? 20 : 16),
          scale: isHovering ? 1.2 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 250,
          damping: 20,
        }}
      />

      {/* Center Dot */}
      {isHovering && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999]"
          style={{
            position: 'fixed',
            left: mousePosition.x - 4,
            top: mousePosition.y - 4,
          }}
        />
      )}
    </>
  )
}