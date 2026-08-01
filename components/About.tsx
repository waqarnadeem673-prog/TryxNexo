'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { useYouTubeStats } from '@/hooks/useYouTubeStats'

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null)
  
const { stats, loading } = useYouTubeStats()

const statsData = [
  { 
    value: loading ? '...' : stats.subscribers.toLocaleString(), 
    label: 'Subscribers' 
  },
  { 
    value: loading ? '...' : stats.videos.toLocaleString(), 
    label: 'Videos Uploaded' 
  },
  { 
    value: loading ? '...' : stats.views.toLocaleString(), 
    label: 'Total Views' 
  },
]

  return (
    <section ref={sectionRef} className="py-20 relative overflow-hidden" id="about">
      <div className="container mx-auto px-6">
        {/* Main Statement */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl lg:text-8xl font-bold mb-8">
            I DON'T JUST PLAY FREE FIRE.
            <br />
            <span className="gradient-text">I LIVE THE BATTLEGROUND.</span>
          </h2>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="glass rounded-2xl p-8 text-center group cursor-pointer"
            >
              <div className="text-5xl font-bold gradient-text mb-4">
                {stat.value}
              </div>
              <div className="text-xl text-gray-300">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* About Text */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="max-w-4xl mx-auto mt-16 text-center"
        >
          <p className="text-xl text-gray-300 leading-relaxed">
            TryxNexo is a passionate Free Fire content creator dedicated to bringing you 
            the most exciting gameplay, epic moments, and strategic insights from the battleground. 
            Every video is crafted to entertain, educate, and inspire fellow gamers.
          </p>
        </motion.div>
      </div>
    </section>
  )
}