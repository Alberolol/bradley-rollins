'use client'

import { useEffect, useRef, useState } from 'react'

export default function TransitionSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    const section = sectionRef.current
    
    if (!video || !section) return

    // Intersection Observer to detect when section is in viewport
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        setIsInView(entry.isIntersecting)
        
        if (!entry.isIntersecting) {
          video.pause()
        }
      },
      { 
        threshold: [0, 0.1, 0.5, 0.9, 1],
        rootMargin: '0px'
      }
    )

    observer.observe(section)

    // Scroll event listener for video control
    const handleScroll = () => {
      if (!video || !section || !isInView) return

      const rect = section.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const sectionHeight = rect.height
      
      // Calculate how much of the section has been scrolled through
      // When section top is at bottom of screen, progress = 0
      // When section bottom is at top of screen, progress = 1
      let scrollProgress = 0
      
      if (rect.top <= windowHeight && rect.bottom >= 0) {
        // Section is in viewport
        const visibleTop = Math.max(0, windowHeight - rect.top)
        // const visibleHeight = Math.min(sectionHeight, visibleTop, rect.bottom) // Removed unused variable
        const totalScrollDistance = sectionHeight + windowHeight
        const currentScroll = visibleTop
        
        scrollProgress = Math.min(Math.max(currentScroll / totalScrollDistance, 0), 1)
      }
      
      // Set video time based on scroll progress
      if (video.duration && !isNaN(video.duration)) {
        const targetTime = scrollProgress * video.duration
        video.currentTime = targetTime
      }
    }

    // Video load event listeners
    video.addEventListener('loadeddata', () => {
      console.log('Transition video loaded successfully')
      video.pause() // Ensure video starts paused
    })
    
    video.addEventListener('error', (e) => {
      console.error('Transition video error:', e)
    })

    // Add scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true })
    
    // Initial call to set video position
    handleScroll()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isInView])

  return (
    <section 
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-background"
      style={{ height: '75vh' }}
    >
      {/* Full-width video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        muted
        playsInline
        preload="auto"
      >
        <source src="/media/videos/transition.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Gradient overlays for better blending */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/30 pointer-events-none"></div>
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background to-transparent pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none"></div>
      
    </section>
  )
}
