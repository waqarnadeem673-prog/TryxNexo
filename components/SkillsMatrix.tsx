// components/SkillsMatrix.tsx
'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'

interface Skill {
  name: string
  level: number
  category: 'gaming' | 'content' | 'technical'
  icon: string
}

const skills: Skill[] = [
  { name: 'Free Fire Gameplay', level: 95, category: 'gaming', icon: '🎮' },
  { name: 'Aim & Accuracy', level: 92, category: 'gaming', icon: '🎯' },
  { name: 'Game Sense', level: 88, category: 'gaming', icon: '🧠' },
  { name: 'Clutch Moments', level: 90, category: 'gaming', icon: '⚡' },
  { name: 'Video Editing', level: 85, category: 'content', icon: '✂️' },
  { name: 'Thumbnail Design', level: 82, category: 'content', icon: '🖼️' },
  { name: 'Content Strategy', level: 80, category: 'content', icon: '📊' },
  { name: 'Streaming Setup', level: 78, category: 'technical', icon: '🎥' },
  { name: 'Audio Quality', level: 85, category: 'technical', icon: '🎧' },
  { name: 'Lighting & Visuals', level: 75, category: 'technical', icon: '💡' },
]

export default function SkillsMatrix() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Gaming Skills Matrix
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My expertise across gaming, content creation, and technical skills
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                y: -5,
                transition: { duration: 0.2 }
              }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-electric-400 transition-all duration-300"
            >
              {/* Skill Header */}
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3">{skill.icon}</span>
                <div>
                  <h3 className="text-white font-semibold text-lg">{skill.name}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    skill.category === 'gaming' ? 'bg-blue-500/20 text-blue-300' :
                    skill.category === 'content' ? 'bg-purple-500/20 text-purple-300' :
                    'bg-green-500/20 text-green-300'
                  }`}>
                    {skill.category.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                  className="h-2 rounded-full bg-gradient-to-r from-electric-400 to-neon-purple"
                />
              </div>

              {/* Level Indicator */}
              <div className="flex justify-between items-center text-sm text-gray-400">
                <span>Skill Level</span>
                <span className="text-electric-400 font-semibold">{skill.level}%</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="text-center p-6 bg-gray-800/30 rounded-xl border border-gray-700">
            <div className="text-3xl text-electric-400 font-bold mb-2">
              {skills.filter(s => s.category === 'gaming').length}
            </div>
            <div className="text-gray-400">Gaming Skills</div>
          </div>
          <div className="text-center p-6 bg-gray-800/30 rounded-xl border border-gray-700">
            <div className="text-3xl text-neon-purple font-bold mb-2">
              {skills.filter(s => s.category === 'content').length}
            </div>
            <div className="text-gray-400">Content Skills</div>
          </div>
          <div className="text-center p-6 bg-gray-800/30 rounded-xl border border-gray-700">
            <div className="text-3xl text-neon-green font-bold mb-2">
              {skills.filter(s => s.category === 'technical').length}
            </div>
            <div className="text-gray-400">Technical Skills</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}   