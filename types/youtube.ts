// types/youtube.ts
export interface YouTubeVideo {
  id: string
  title: string
  description: string
  thumbnail: string
  publishedAt: string
  duration: string
  viewCount: string
  likeCount?: string
  type: 'video' | 'short' | 'live'
  url: string
}

export interface FilterOption {
  id: 'shorts' | 'videos' | 'live'
  label: string
  icon: string
}