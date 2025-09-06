'use client'

import { useEffect, useRef, useState } from 'react'

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  // const [mouseX, setMouseX] = useState(0) // Removed unused variable
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Intersection Observer to pause video when not visible
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        setIsVisible(entry.isIntersecting)
        
        if (videoRef.current) {
          if (entry.isIntersecting) {
            // Resume video interaction when visible
            videoRef.current.style.display = 'block'
          } else {
            // Pause and hide video when not visible to save memory
            videoRef.current.pause()
            videoRef.current.style.display = 'none'
          }
        }
      },
      { threshold: 0.1 }
    )

    const heroElement = document.getElementById('hero-section')
    if (heroElement) {
      observer.observe(heroElement)
    }

    return () => {
      if (heroElement) {
        observer.unobserve(heroElement)
      }
    }
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Only process mouse events when hero is visible
      if (!isVisible) return
      
      const x = e.clientX
      const windowWidth = window.innerWidth
      const mousePercentage = x / windowWidth
      // setMouseX(mousePercentage) // Commented out unused state setter
      
      // Control video playback based on mouse position
      if (videoRef.current) {
        const video = videoRef.current
        const duration = video.duration
        
        if (!isNaN(duration)) {
          // Set video time based on mouse X position (0 to duration)
          video.currentTime = mousePercentage * duration
        }
      }
    }

    // Add video load event listeners for debugging
    if (videoRef.current) {
      const video = videoRef.current
      
      video.addEventListener('loadeddata', () => {
        console.log('Video loaded successfully')
        video.pause() // Ensure video is paused when loaded
      })
      
      video.addEventListener('error', (e) => {
        console.error('Video error:', e)
      })
      
      // Ensure video is paused immediately
      video.pause()
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [isVisible])

  return (
    <section id="hero-section" className="bg-background sticky top-20 overflow-hidden" style={{ height: 'calc(100vh - 5rem)' }}>
      {/* Video Background */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover opacity-100"
        muted
        playsInline
        preload="auto"
      >
        <source src="/media/videos/hero-animation.mp4" type="video/mp4" />
        <source src="/media/videos/hero-animation.mov" type="video/quicktime" />
        Your browser does not support the video tag.
      </video>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-between">
        
        {/* Main content area - centered vertically */}
        <div className="flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left/Center - Title */}
            <div className="flex justify-center lg:justify-start">
              <h1 className="text-6xl lg:text-8xl font-bold text-primary leading-tight text-center lg:text-left">
                Bradley &<br />
                Rollins
              </h1>
            </div>
            
            {/* Right side - Description text */}
            <div className="flex justify-center lg:justify-end">
              <div className="text-left">
                <p className="text-xl lg:text-2xl text-foreground leading-relaxed">
                  La cybersécurité au service<br />
                  de votre entreprise, avec une<br />
                  cyberdéfense axé sur<br />
                  l&apos;innovation
                </p>
              </div>
            </div>
            
          </div>
        </div>
        
        {/* Contact info and scroll indicator */}
        <div className="pb-8">
          <div className="relative flex flex-col sm:flex-row justify-between items-center sm:items-end gap-4 sm:gap-0">
            <div className="text-primary text-lg order-2 sm:order-1">
              contact@bradleyrollins.com
            </div>
            
            {/* Scroll indicator - center */}
            <div className="absolute left-1/2 transform -translate-x-1/2 flex flex-col items-center order-3 sm:order-2 animate-bounce">
              <svg className="w-6 h-6 text-primary animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
            
            <div className="text-primary text-lg order-1 sm:order-3">
              +1 123 123 1234
            </div>
          </div>
        </div>
        
      </div>
    </section>
  )
}
