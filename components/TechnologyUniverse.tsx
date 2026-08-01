'use client'

import { motion } from 'framer-motion'

const gamingElements = [
  { name: 'Free Fire', x: '10%', y: '20%', delay: 0 },
  { name: 'Gameplay', x: '30%', y: '40%', delay: 0.2 },
  { name: 'Streaming', x: '70%', y: '30%', delay: 0.4 },
  { name: 'Montages', x: '20%', y: '70%', delay: 0.6 },
  { name: 'Esports', x: '60%', y: '60%', delay: 0.8 },
  { name: 'Community', x: '80%', y: '80%', delay: 1.0 },
]

export default function TechnologyUniverse() {
  return (
    <section className="py-20 relative min-h-screen overflow-hidden" id="gaming">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl lg:text-7xl font-bold text-center mb-16"
        >
          GAMING UNIVERSE
        </motion.h2>
      </div>

      <div className="relative w-full h-96 lg:h-[600px]">
        {gamingElements.map((element, index) => (
          <motion.div
            key={element.name}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 1, 
              delay: element.delay,
              repeat: Infinity,
              repeatType: 'reverse',
              repeatDelay: 2 
            }}
            whileHover={{ scale: 1.2 }}
            className="absolute glass rounded-full w-20 h-20 flex items-center justify-center cursor-pointer group"
            style={{ left: element.x, top: element.y }}
          >
            <span className="text-sm font-semibold">{element.name}</span>
            
            {/* Hover Info */}
            <div className="absolute bottom-full mb-2 glass-dark rounded-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              <div className="text-xs text-gray-300">Core element of TryxNexo content</div>
            </div>
          </motion.div>
        ))}

        {/* Connecting Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {gamingElements.map((element, index) => 
            gamingElements.slice(index + 1).map((otherElement, otherIndex) => (
              <motion.line
                key={`${index}-${otherIndex}`}
                x1={element.x}
                y1={element.y}
                x2={otherElement.x}
                y2={otherElement.y}
                stroke="rgba(59, 130, 246, 0.3)"
                strokeWidth="1"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            ))
          )}
        </svg>
      </div>
    </section>
  )
}