import { NextResponse } from 'next/server'

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY
const CHANNEL_ID = 'UCVUgVDeI__drwzmhQu22O7A'

export async function GET() {
  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${CHANNEL_ID}&key=${YOUTUBE_API_KEY}`,
      { cache: 'no-store' }
    )

    if (!response.ok) {
      const error = await response.text()
      console.error(error)

      return NextResponse.json(
        {
          subscribers: 0,
          videos: 0,
          views: 0,
        },
        { status: 500 }
      )
    }

    const data = await response.json()

    if (!data.items?.length) {
      return NextResponse.json(
        {
          subscribers: 0,
          videos: 0,
          views: 0,
        },
        { status: 404 }
      )
    }

    const stats = data.items[0].statistics

    return NextResponse.json({
      subscribers: Number(stats.subscriberCount),
      videos: Number(stats.videoCount),
      views: Number(stats.viewCount),
    })
  } catch (err) {
    console.error(err)

    return NextResponse.json(
      {
        subscribers: 0,
        videos: 0,
        views: 0,
      },
      { status: 500 }
    )
  }
}