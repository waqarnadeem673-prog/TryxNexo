import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import CustomCursor from '@/components/CustomCursor'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'TryxNexo - Free Fire Esports Creator & Content Creator',
  description: 'Professional Free Fire content creator, streamer, and esports athlete. Watch epic gameplay, montages, and join the gaming journey.',
  keywords: 'TryxNexo, Free Fire, Esports, Gaming, Content Creator, YouTube, Streamer',
  authors: [{ name: 'TryxNexo' }],
  creator: 'TryxNexo',
  publisher: 'TryxNexo',

  openGraph: {
    title: 'TryxNexo - Free Fire Esports Creator',
    description: 'Professional Free Fire content creator and esports athlete.',
    url: 'https://yourdomain.com',
    siteName: 'TryxNexo Gaming',
    images: [
      {
        url: '/api/placeholder/1200/630',
        width: 1200,
        height: 630,
        alt: 'TryxNexo - Free Fire Esports Creator',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html 
      lang="en" 
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <meta name="theme-color" content="#000000" />
      </head>

      <body className="antialiased">
        <CustomCursor />
        {children}
      </body>
    </html>
  )
}