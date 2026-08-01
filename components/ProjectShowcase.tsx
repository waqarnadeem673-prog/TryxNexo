'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

const videos = [
  {
    title: 'Free Fire Montage',
    description: 'Epic gameplay highlights and insane kills compilation',
    type: 'Gameplay',
    result: 'First upload - Start of the journey',
  },
  {
    title: 'Coming Soon: Rank Push',
    description: 'Grandmaster rank push with pro strategies',
    type: 'Rank Push',
    result: 'Upcoming content',
  },
  {
    title: 'Coming Soon: Tips & Tricks',
    description: 'Improve your Free Fire skills with expert tips',
    type: 'Educational',
    result: 'Skill development series',
  },
  {
    title: 'Coming Soon: Tournament',
    description: 'Competitive gameplay and tournament highlights',
    type: 'Esports',
    result: 'Pro-level content',
  },
  {
    title: 'Coming Soon: Live Stream',
    description: 'Interactive streaming sessions with viewers',
    type: 'Stream',
    result: 'Community engagement',
  },
]

export default function ProjectShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section ref={sectionRef} className="py-20 relative overflow-hidden" id="videos">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl lg:text-7xl font-bold text-center mb-16"
        >
          VIDEO SHOWCASE
        </motion.h2>
      </div>

      <div ref={containerRef} className="flex overflow-x-hidden py-10">
        <div className="flex gap-8 px-6">
          {[...videos, ...videos].map((video, index) => (
            <motion.div
              key={`${video.title}-${index}`}
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="flex-shrink-0 w-80 lg:w-96 glass rounded-2xl overflow-hidden group cursor-pointer"
              onClick={() => window.open('https://www.youtube.com/@tryxnexo', '_blank')}
            >
              <div className="h-48 bg-gradient-to-br from-electric-400 to-neon-purple relative overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-20 group-hover:opacity-10 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold">{video.title}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3">{video.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{video.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-gray-800 rounded-full text-xs">
                    {video.type}
                  </span>
                  <span className="px-3 py-1 bg-electric-400 rounded-full text-xs text-black">
                    Free Fire
                  </span>
                </div>
                
                <div className="text-electric-400 font-semibold">{video.result}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}