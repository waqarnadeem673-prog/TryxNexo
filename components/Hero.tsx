'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial } from '@react-three/drei'
import { useYouTubeStats } from '@/hooks/useYouTubeStats'

function HolographicSphere() {
  const meshRef = useRef<any>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005
      meshRef.current.rotation.x += 0.002
    }
  })

  return (
    <Sphere ref={meshRef} args={[1, 100, 200]} scale={2}>
      <MeshDistortMaterial
        color="#3b82f6"
        attach="material"
        distort={0.5}
        speed={2}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  )
}

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  
  const { stats, loading, error } = useYouTubeStats()

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Text reveal animation on load
    gsap.fromTo('.char', 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.05,
        ease: 'power3.out'
      }
    )

    // Hero section scroll animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
      }
    })

    tl.to(textRef.current, {
      y: -50,
      opacity: 0.7,
      duration: 1,
    }, 0)
    
    tl.to(canvasRef.current, {
      scale: 1.1,
      y: 20,
      duration: 1,
    }, 0)

    ScrollTrigger.create({
      trigger: heroRef.current,
      start: 'top top',
      end: 'bottom top',
      onLeave: () => {
        gsap.to([textRef.current, canvasRef.current], {
          opacity: 0,
          duration: 0.3,
        })
      },
      onEnterBack: () => {
        gsap.to([textRef.current, canvasRef.current], {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
        })
      }
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  const headline = "TRYXNEXO"
  const subheadline = "FREE FIRE ESPORTS CREATOR"
  const chars = headline.split('')
  const subChars = subheadline.split('')

  // Format numbers with commas
  const formatNumber = (num: number) => {
    return num.toLocaleString()
  }

  return (
    <section ref={heroRef} className="relative h-screen hero-bg particle-bg overflow-hidden" id="home">
      <div ref={sectionRef} className="container mx-auto px-6 h-full flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            ref={textRef}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            className="z-10"
          >
            <h1 className="text-6xl lg:text-8xl font-bold mb-4 leading-tight tracking-tight">
              {chars.map((char, index) => (
                <span key={index} className="char inline-block">
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h1>
            
            <h2 className="text-2xl lg:text-3xl font-semibold mb-6 text-electric-400">
              {subChars.map((char, index) => (
                <span key={index} className="char inline-block">
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h2>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Professional Free Fire content creator, streamer, and esports athlete. 
              Join me on the journey to become the best in the battleground.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button 
                data-cursor-hover
                whileHover={{ 
                  scale: 1.05,
                  y: -2,
                  boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)"
                }}
                whileTap={{ scale: 0.98 }}
                className="magnetic-btn glass px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gradient-to-r from-electric-400 to-electric-600 transition-all duration-300 relative overflow-hidden group"
                onClick={() => window.open('https://www.youtube.com/@tryxnexo', '_blank')}
              >
                <span className="relative z-10">Watch Videos</span>
                <div className="absolute inset-0 bg-gradient-to-r from-electric-400 to-neon-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
              
              <motion.button 
                data-cursor-hover
                whileHover={{ 
                  scale: 1.05,
                  y: -2,
                  boxShadow: "0 20px 40px rgba(168, 85, 247, 0.3)"
                }}
                whileTap={{ scale: 0.98 }}
                className="magnetic-btn border border-neon-purple px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gradient-to-r from-neon-purple to-purple-600 transition-all duration-300 relative overflow-hidden group"
                onClick={() => window.open('https://www.youtube.com/@tryxnexo', '_blank')}
              >
                <span className="relative z-10">Join Stream</span>
                <div className="absolute inset-0 bg-gradient-to-r from-neon-purple to-electric-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            </div>

            {/* Real-time Stats */}
            <div className="flex gap-8 mt-8 text-sm text-gray-400">
              <div>
                <div className="text-2xl font-bold text-electric-400">
                  {loading ? (
                    <div className="w-6 h-6 border-2 border-electric-400 border-t-transparent rounded-full animate-spin" />
                  ) : error ? (
                    '—'
                  ) : (
                    formatNumber(stats.subscribers)
                  )}
                </div>
                <div>Subscribers</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-neon-purple">
                  {loading ? (
                    <div className="w-6 h-6 border-2 border-neon-purple border-t-transparent rounded-full animate-spin" />
                  ) : error ? (
                    '—'
                  ) : (
                    formatNumber(stats.videos)
                  )}
                </div>
                <div>Videos</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-neon-green">
                  {loading ? (
                    <div className="w-6 h-6 border-2 border-neon-green border-t-transparent rounded-full animate-spin" />
                  ) : error ? (
                    '—'
                  ) : (
                    formatNumber(stats.views)
                  )}
                </div>
                <div>Views</div>
              </div>
            </div>

            {/* Last Updated */}
            {!loading && !error && stats.lastUpdated && (
              <div className="text-xs text-gray-500 mt-2">
                Updated: {new Date(stats.lastUpdated).toLocaleTimeString()}
              </div>
            )}
          </motion.div>

          {/* Right 3D Object */}
          <motion.div
            ref={canvasRef}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="h-96 lg:h-full"
          >
            <Canvas camera={{ position: [0, 0, 5] }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} />
              <HolographicSphere />
            </Canvas>
          </motion.div>
        </div>
      </div>

      {/* Background Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-electric-400 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${6 + Math.random() * 6}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>
    </section>
  )
}
