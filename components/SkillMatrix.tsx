'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const skills = [
  {
    title: 'Free Fire Gameplay',
    level: 95,
    description: 'Master of close-range combat, strategic positioning, and team coordination',
    color: 'from-electric-400 to-electric-600',
  },
  {
    title: 'Content Creation',
    level: 88,
    description: 'Video editing, thumbnail design, and engaging content strategy',
    color: 'from-neon-purple to-purple-600',
  },
  {
    title: 'Streaming',
    level: 92,
    description: 'Live gameplay, audience interaction, and community building',
    color: 'from-neon-green to-green-600',
  },
  {
    title: 'Esports Strategy',
    level: 90,
    description: 'Tournament preparation, team tactics, and competitive mindset',
    color: 'from-cyan-400 to-cyan-600',
  },
  {
    title: 'Video Editing',
    level: 96,
    description: 'Fast-paced montages, cinematic effects, and smooth transitions',
    color: 'from-pink-400 to-pink-600',
  },
  {
    title: 'Community Engagement',
    level: 94,
    description: 'Building loyal fanbase, responding to comments, and creating hype',
    color: 'from-orange-400 to-orange-600',
  },
]

export default function SkillMatrix() {
  const [expandedSkill, setExpandedSkill] = useState<number | null>(null)

  return (
    <section className="py-20 relative" id="skills">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl lg:text-7xl font-bold text-center mb-16"
        >
          GAMING SKILLS
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass rounded-xl p-6 cursor-pointer relative overflow-hidden group"
              onClick={() => setExpandedSkill(expandedSkill === index ? null : index)}
            >
              {/* Progress Circle */}
              <div className="relative w-20 h-20 mx-auto mb-4">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.1)"
                    strokeWidth="8"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke={`url(#gradient-${index})`}
                    strokeWidth="8"
                    strokeLinecap="round"
                    initial={{ strokeDasharray: '283', strokeDashoffset: '283' }}
                    whileInView={{ strokeDashoffset: 283 * (1 - skill.level / 100) }}
                    transition={{ duration: 2, ease: 'easeOut' }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold">{skill.level}%</span>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-center mb-2">{skill.title}</h3>
              
              <AnimatePresence>
                {expandedSkill === index && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-gray-300 text-sm text-center"
                  >
                    {skill.description}
                  </motion.p>
                )}
              </AnimatePresence>

              <defs>
                <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" className={`text-${skill.color.split(' ')[0].split('-')[1]}-400`} />
                  <stop offset="100%" className={`text-${skill.color.split(' ')[1].split('-')[1]}-600`} />
                </linearGradient>
              </defs>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}