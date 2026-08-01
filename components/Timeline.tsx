'use client'

import { motion } from 'framer-motion'

const milestones = [
  { year: '2023', title: 'Channel Launch', description: 'Started the TryxNexo YouTube journey with Free Fire content' },
  { year: '2024', title: 'Content Expansion', description: 'Growing library of gameplay, montages, and tutorials' },
  { year: '2025', title: 'Community Building', description: 'Building loyal fanbase and engaging with viewers' },
  { year: '2026', title: 'Esports Pro', description: 'Competitive tournaments and professional gaming career' },  
]

export default function Timeline() {
  return (
    <section className="py-20 relative" id="journey">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl lg:text-7xl font-bold text-center mb-16"
        >
          MY GAMING JOURNEY
        </motion.h2>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-electric-400 to-neon-purple" />
          
          <div className="space-y-20">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className={`flex items-center ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className="glass rounded-2xl p-6">
                    <div className="text-electric-400 text-2xl font-bold mb-2">
                      {milestone.year}
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{milestone.title}</h3>
                    <p className="text-gray-300">{milestone.description}</p>
                  </div>
                </div>

                {/* Year Marker */}
                <div className="relative z-10">
                  <div className="w-6 h-6 bg-electric-400 rounded-full border-4 border-black" />
                </div>

                {/* Spacer */}
                <div className="w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}