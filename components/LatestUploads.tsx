// components/LatestUploads.tsx
'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useYouTubeVideos, YouTubeVideo } from '@/hooks/useYouTubeVideos'

interface FilterOption {
  id: 'shorts' | 'videos' | 'live'
  label: string
  icon: string
}

const filterOptions: FilterOption[] = [
  { id: 'shorts', label: 'Shorts', icon: '▶️' },
  { id: 'videos', label: 'Videos', icon: '🎬' },
  { id: 'live', label: 'Live', icon: '🔴' }
]

// Video Player Component
function VideoPlayer({ video, isOpen, onClose }: { 
  video: YouTubeVideo, 
  isOpen: boolean, 
  onClose: () => void 
}) {
  if (!isOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-full max-w-4xl mx-4 bg-gray-900 rounded-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
        >
          ✕
        </button>

        {/* YouTube Embed */}
        <div className="relative aspect-video">
          <iframe
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={video.title}
          />
        </div>

        {/* Video Info */}
        <div className="p-6">
          <h3 className="text-white text-xl font-semibold mb-2">{video.title}</h3>
          <p className="text-gray-300 text-sm">{video.description.substring(0, 200)}...</p>
          <div className="flex justify-between items-center mt-4 text-sm text-gray-400">
            <span>{video.viewCount} views</span>
            <span>{new Date(video.publishedAt).toLocaleDateString()}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function LatestUploads() {
  const { videos, loading, error } = useYouTubeVideos()
  const [selectedFilter, setSelectedFilter] = useState<'shorts' | 'videos' | 'live'>('shorts')
  const [visibleCount, setVisibleCount] = useState(3)
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo | null>(null)
  const [isPlayerOpen, setIsPlayerOpen] = useState(false)

  // Proper filtering logic - shorts should NOT appear in videos tab
  const filteredVideos = useMemo(() => {
    const filtered = videos.filter(video => {
      if (selectedFilter === 'shorts') return video.type === 'short'
      if (selectedFilter === 'videos') return video.type === 'video' // Only actual videos
      if (selectedFilter === 'live') return video.type === 'live'
      return false
    })
    
    // Sort by published date (newest first)
    return filtered.sort((a, b) => 
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
  }, [videos, selectedFilter])

  const visibleVideos = filteredVideos.slice(0, visibleCount)
  const hasMore = visibleCount < filteredVideos.length

  const handleViewMore = () => {
    setVisibleCount(prev => prev + 3)
  }

  const handleVideoClick = (video: YouTubeVideo) => {
    if (video.type === 'live') {
      // Redirect to YouTube for live streams
      window.open(video.url, '_blank')
    } else {
      // Play video/short on site
      setSelectedVideo(video)
      setIsPlayerOpen(true)
    }
  }

  const closePlayer = () => {
    setIsPlayerOpen(false)
    setSelectedVideo(null)
  }

  if (loading) {
    return (
      <section id="latest-uploads" className="py-20 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-2xl text-gray-400">Loading videos...</div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section id="latest-uploads" className="py-20 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-red-400">Error loading videos: {error}</div>
        </div>
      </section>
    )
  }

  return (
    <section id="latest-uploads" className="py-20 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Latest Uploads
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Watch my latest Free Fire content, shorts, and live streams
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center space-x-4 mb-8"
        >
          {filterOptions.map((filter) => (
            <button
              key={filter.id}
              onClick={() => {
                setSelectedFilter(filter.id)
                setVisibleCount(3)
              }}
              className={`px-6 py-3 rounded-full border transition-all duration-300 ${
                selectedFilter === filter.id
                  ? 'bg-gradient-to-r from-electric-400 to-neon-purple text-black border-transparent'
                  : 'border-gray-600 text-gray-300 hover:border-electric-400 hover:text-white'
              }`}
            >
              <span className="mr-2">{filter.icon}</span>
              {filter.label}
            </button>
          ))}
        </motion.div>

        {/* Content Display */}
        {filteredVideos.length > 0 ? (
          <>
            {/* Videos Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
            >
              <AnimatePresence mode="wait">
                {visibleVideos.map((video, index) => (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="group cursor-pointer"
                    onClick={() => handleVideoClick(video)}
                  >
                    <div className="relative overflow-hidden rounded-lg bg-gray-900/50 border border-gray-800 group-hover:border-electric-400 transition-all duration-300">
                      {/* Thumbnail */}
                      <div className="relative aspect-video overflow-hidden">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        
                        {/* Play Button Overlay */}
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="w-16 h-16 bg-electric-400/90 rounded-full flex items-center justify-center">
                            <span className="text-2xl">▶</span>
                          </div>
                        </div>

                        {/* Live Badge */}
                        {video.type === 'live' && (
                          <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded-full text-sm font-medium">
                            🔴 LIVE
                          </div>
                        )}

                        {/* Shorts Badge */}
                        {video.type === 'short' && (
                          <div className="absolute top-3 left-3 bg-purple-600 text-white px-2 py-1 rounded-full text-sm font-medium">
                            SHORTS
                          </div>
                        )}

                        {/* Duration */}
                        <div className="absolute bottom-3 right-3 bg-black/80 text-white px-2 py-1 rounded text-sm">
                          {video.duration}
                        </div>
                      </div>

                      {/* Video Info */}
                      <div className="p-4">
                        <h3 className="text-white font-semibold mb-2 line-clamp-2 group-hover:text-electric-400 transition-colors">
                          {video.title}
                        </h3>
                        <p className="text-gray-400 text-sm line-clamp-2 mb-3">
                          {video.description}
                        </p>
                        <div className="flex justify-between items-center text-xs text-gray-500">
                          <span>{new Date(video.publishedAt).toLocaleDateString()}</span>
                          <span>{video.viewCount} views</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* View More Button */}
            {hasMore && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center"
              >
                <button
                  onClick={handleViewMore}
                  className="px-8 py-3 bg-gradient-to-r from-electric-400 to-neon-purple text-black font-semibold rounded-full hover:scale-105 transition-transform duration-300"
                >
                  View More
                </button>
              </motion.div>
            )}
          </>
        ) : (
          // No Content Message
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-400 text-lg">
              {selectedFilter === 'videos' && 'No videos available yet. Follow me for updates!'}
              {selectedFilter === 'live' && 'No live streams available yet. Follow me for updates!'}
              {selectedFilter === 'shorts' && 'No shorts available yet. Coming soon!'}
            </p>
          </motion.div>
        )}

        {/* Video Player Modal */}
        <AnimatePresence>
          {isPlayerOpen && selectedVideo && (
            <VideoPlayer 
              video={selectedVideo} 
              isOpen={isPlayerOpen} 
              onClose={closePlayer} 
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}