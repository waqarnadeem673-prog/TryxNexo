'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10" />
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            animation: 'gridMove 20s linear infinite',
          }}
        />
      </div>

      <div className="relative z-20 py-20">
        <div className="container mx-auto px-6">
          {/* Final Statement */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl lg:text-6xl font-bold mb-end mb-6">
              "GAME LIKE A PRO, LIVE LIKE A LEGEND."
            </h2>
          </motion.div>

          {/* Content */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo */}
            <div>
              <div className="text-2xl font-bold gradient-text mb-4">TRYXNEXO</div>
              <p className="text-gray-400">
                Free Fire Esports Creator & Content Creator
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="font-semibold mb-4">Navigation</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-electric-400 transition-colors">Home</a></li>
                <li><a href="#videos" className="hover:text-electric-400 transition-colors">Videos</a></li>
                <li><a href="#gaming" className="hover:text-electric-400 transition-colors">Gaming</a></li>
                <li><a href="#contact" className="hover:text-electric-400 transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Content Types */}
            <div>
              <h3 className="font-semibold mb-4">Content</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Gameplay</li>
                <li>Montages</li>
                <li>Rank Push</li>
                <li>Tips & Tricks</li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h3 className="font-semibold mb-4">Connect</h3>
              <div className="flex space-x-4">
                <a 
                  href="https://www.youtube.com/@tryxnexo" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-electric-400 transition-colors"
                >
                  YouTube
                </a>
                <a href="#" className="text-gray-400 hover:text-electric-400 transition-colors">
                  Instagram
                </a>
                <a href="#" className="text-gray-400 hover:text-electric-400 transition-colors">
                  Discord
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2026 TryxNexo Gaming. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}