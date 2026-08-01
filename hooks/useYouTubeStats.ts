// hooks/useYouTubeStats.ts
import { useState, useEffect } from 'react'

interface YouTubeStats {
  subscribers: number
  videos: number
  views: number
  lastUpdated: string
  error?: string
}

export function useYouTubeStats() {
  const [stats, setStats] = useState<YouTubeStats>({
    subscribers: 0,
    videos: 0,
    views: 0,
    lastUpdated: '',
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true

    async function fetchStats() {
      try {
        setLoading(true)
        const response = await fetch('/api/youtube-stats')
        
        if (!response.ok) {
          throw new Error('Failed to fetch stats')
        }

        const data = await response.json()
        
        if (mounted) {
          if (data.error) {
            setError(data.error)
          } else {
            setStats(data)
            setError(null)
          }
          setLoading(false)
        }
      } catch (err) {
        if (mounted) {
          setError('Failed to load YouTube stats')
          setLoading(false)
        }
      }
    }

    fetchStats()

    // Refresh stats every 5 minutes (optional)
    const interval = setInterval(fetchStats, 5 * 60 * 1000)

    return () => {
      mounted = false
      clearInterval(interval)
    }
  }, [])

  return { stats, loading, error }
}