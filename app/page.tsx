// app/page.tsx
'use client'

import { useEffect, useState } from 'react'
import LoadingScreen from '@/components/LoadingScreen'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import SkillsMatrix from '@/components/SkillsMatrix'
import TechnologyUniverse from '@/components/TechnologyUniverse'
import Timeline from '@/components/Timeline'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import LatestUploads from '@/components/LatestUploads' // Add this import

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      
      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="skills">
        <SkillsMatrix />
      </section>

      {/* Add Latest Uploads Section */}
      <section id="latest-uploads">
        <LatestUploads />
      </section>

      <section id="technology">
        <TechnologyUniverse />
      </section>

      <section id="journey">
        <Timeline />
      </section>

      <section id="community">
        <Testimonials />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <Footer />
    </main>
  )
}