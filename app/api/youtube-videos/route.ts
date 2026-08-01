// app/api/youtube-videos/route.ts
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const API_KEY = process.env.YOUTUBE_API_KEY
    const CHANNEL_ID = 'UCVUgVDeI__drwzmhQu22O7A' // Your channel ID
    
    if (!API_KEY) {
      return NextResponse.json(
        { error: 'YouTube API key not configured' },
        { status: 500 }
      )
    }

    // Fetch channel uploads playlist
    const channelResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/channels?part=contentDetails&id=${CHANNEL_ID}&key=${API_KEY}`
    )
    
    if (!channelResponse.ok) {
      throw new Error('Failed to fetch channel data')
    }
    
    const channelData = await channelResponse.json()
    const uploadsPlaylistId = channelData.items[0].contentDetails.relatedPlaylists.uploads

    // Fetch latest videos from uploads playlist
    const videosResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=50&key=${API_KEY}`
    )
    
    if (!videosResponse.ok) {
      throw new Error('Failed to fetch videos')
    }
    
    const videosData = await videosResponse.json()

    // Process videos to determine type and get additional details
    const processedVideos = await Promise.all(
      videosData.items.map(async (item: any) => {
        const videoId = item.snippet.resourceId.videoId
        
        // Get video details including duration
        const videoDetailsResponse = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&id=${videoId}&key=${API_KEY}`
        )
        
        if (!videoDetailsResponse.ok) {
          throw new Error('Failed to fetch video details')
        }
        
        const videoDetails = await videoDetailsResponse.json()
        const detail = videoDetails.items[0]
        
        // Determine video type (short, video, or live)
        let type: 'video' | 'short' | 'live' = 'video'
        if (detail.snippet.liveBroadcastContent === 'live' || detail.snippet.liveBroadcastContent === 'upcoming') {
          type = 'live'
        } else if (detail.contentDetails.duration === 'PT0H0M60S' || 
                  detail.snippet.title.toLowerCase().includes('#shorts') ||
                  detail.snippet.description.toLowerCase().includes('#shorts')) {
          type = 'short'
        }

        return {
          id: videoId,
          title: detail.snippet.title,
          description: detail.snippet.description,
          thumbnail: detail.snippet.thumbnails.high?.url || detail.snippet.thumbnails.default.url,
          publishedAt: detail.snippet.publishedAt,
          duration: type === 'live' ? 'LIVE' : formatDuration(detail.contentDetails.duration),
          viewCount: formatCount(detail.statistics.viewCount),
          likeCount: formatCount(detail.statistics.likeCount),
          type,
          url: `https://www.youtube.com/watch?v=${videoId}`
        }
      })
    )

    return NextResponse.json({ videos: processedVideos })
  } catch (error) {
    console.error('YouTube API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch YouTube videos' },
      { status: 500 }
    )
  }
}

// Helper function to format duration (PT1H30M20S -> 1:30:20)
function formatDuration(duration: string): string {
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
  if (!match) return '0:00'
  
  const hours = match[1] ? parseInt(match[1]) : 0
  const minutes = match[2] ? parseInt(match[2]) : 0
  const seconds = match[3] ? parseInt(match[3]) : 0
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

// Helper function to format count (1000 -> 1K)
function formatCount(count: string): string {
  const num = parseInt(count)
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}