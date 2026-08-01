'use client'

import { motion } from 'framer-motion'

export default function Videos() {
  // Note: In a real implementation, you would fetch this from YouTube API
  const latestVideos = [
    {
      id: 'latest',
      title: 'My First Free Fire Video',
      description: 'The beginning of the TryxNexo journey - epic gameplay and insane moments',
      thumbnail: '/api/placeholder/400/225',
      duration: '10:30',
      views: 'Starting soon',
      date: 'Just uploaded',
    }
  ]

  return (
    <section className="py-20 relative" id="latest">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl lg:text-7xl font-bold text-center mb-16"
        >
          LATEST VIDEOS
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="glass rounded-2xl overflow-hidden group cursor-pointer"
              onClick={() => window.open('https://www.youtube.com/@tryxnexo', '_blank')}
            >
              <div className="h-48 bg-gradient-to-br from-electric-400 to-neon-purple relative overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-20 group-hover:opacity-10 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🎮</div>
                    <div className="text-sm">Watch on YouTube</div>
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 px-2 py-1 rounded text-xs">
                  {video.duration}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3">{video.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{video.description}</p>
                
                <div className="flex justify-between text-xs text-gray-400">
                  <span>{video.views} views</span>
                  <span>{video.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* YouTube API Integration Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 text-sm">
            🔧 To show real-time latest videos, integrate with YouTube Data API v3
          </p>
          <p className="text-gray-500 text-xs mt-2">
            API endpoint: https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=UCVUgVDeI__drwzmhQu22O7A&order=date&maxResults=6
          </p>
        </motion.div>
      </div>
    </section>
  )
}