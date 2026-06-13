'use client'

import { useEffect, useState } from 'react'
import storyboardImage from '@/assets/storyboard-image.avif'

export function About() {
  const [activeFrame, setActiveFrame] = useState(-1)
  const [animationStarted, setAnimationStarted] = useState(false)

  const processSteps = [
    {
      number: "01",
      title: "Brief & Mood",
      description: "We listen, sketch references, and choose film stock together",
      color: "accent-blue"
    },
    {
      number: "02", 
      title: "Location & Light",
      description: "Scouting, golden-hour planning, and analog test rolls",
      color: "accent-emerald"
    },
    {
      number: "03",
      title: "Shoot on Film",
      description: "35mm and medium format, slow and intentional frames",
      color: "accent-purple"
    },
    {
      number: "04",
      title: "Darkroom Develop",
      description: "Hand-developed in our chemistry, scanned at high resolution",
      color: "accent-blue"
    },
    {
      number: "05",
      title: "Prints Delivered",
      description: "Archival fibre prints, web gallery, and a keepsake contact sheet",
      color: "accent-purple"
    }
  ]

  useEffect(() => {
    // Start film animation after a 3 second pause
    setTimeout(() => {
      setAnimationStarted(true)
      processSteps.forEach((_, index) => {
        setTimeout(() => {
          setActiveFrame(index)
         
        }, index * 2000 + 1000) // Ultra slow: Start after 24s, then every 72s
      })
    }, 3000) // 3 second pause after section loads
  }, [])

  return (
    <section id="about" className="relative py-12 lg:py-16 bg-background overflow-hidden">
      
      {/* Cinematic Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />
      
      {/* Film Grain Effect */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.8) 1px, transparent 0)`,
          backgroundSize: '3px 3px',
          animation: 'filmGrain 8s infinite'
        }} />
      </div>

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-3 h-3 bg-accent-emerald rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-muted-foreground">
              Behind the Lens
            </span>
            <div className="w-3 h-3 bg-accent-blue rounded-full animate-pulse" />
          </div>
          
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6 text-foreground">
            From Brief to Hand-Print
          </h2>
          
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Every shoot unfolds at the patient pace of film — one frame at a time
          </p>
        </div>

        {/* Film Strip Container */}
        <div className="relative max-w-7xl mx-auto">
          
          {/* Film Strip Background */}
          <div className="relative bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950 rounded-xl overflow-hidden"
               style={{ boxShadow: '0 25px 50px rgba(0,0,0,0.5), inset 0 2px 0 rgba(255,255,255,0.05)' }}>
            
            {/* Film Perforations - Top - Now animated */}
            <div className="absolute top-0 left-0 right-0 h-6 bg-black z-20 overflow-hidden">
              <div className={`flex items-center justify-between px-12 h-full ${
                animationStarted ? 'perforations-scroll-animation' : ''
              }`} style={{ width: '200%' }}>
                {/* First set of perforations */}
                {[...Array(20)].map((_, i) => (
                  <div key={`top-${i}`} className="w-4 h-3 bg-gray-800 rounded-sm border border-gray-700 flex-shrink-0" 
                       style={{ boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.8)' }} />
                ))}
                {/* Duplicate set for seamless loop */}
                {[...Array(20)].map((_, i) => (
                  <div key={`top-dup-${i}`} className="w-4 h-3 bg-gray-800 rounded-sm border border-gray-700 flex-shrink-0" 
                       style={{ boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.8)' }} />
                ))}
              </div>
            </div>
            
            {/* Film Perforations - Bottom - Now animated */}
            <div className="absolute bottom-0 left-0 right-0 h-6 bg-black z-20 overflow-hidden">
              <div className={`flex items-center justify-between px-12 h-full ${
                animationStarted ? 'perforations-scroll-animation' : ''
              }`} style={{ width: '200%' }}>
                {/* First set of perforations */}
                {[...Array(20)].map((_, i) => (
                  <div key={`bottom-${i}`} className="w-4 h-3 bg-gray-800 rounded-sm border border-gray-700 flex-shrink-0"
                       style={{ boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.8)' }} />
                ))}
                {/* Duplicate set for seamless loop */}
                {[...Array(20)].map((_, i) => (
                  <div key={`bottom-dup-${i}`} className="w-4 h-3 bg-gray-800 rounded-sm border border-gray-700 flex-shrink-0"
                       style={{ boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.8)' }} />
                ))}
              </div>
            </div>

            {/* Film Frames Container - Scrolling Animation */}
            <div className="relative py-6 px-8 overflow-hidden h-64 max-w-full">
              <div className={`flex transition-transform duration-1000 ease-in-out ${
                animationStarted ? 'film-scroll-animation' : ''
              }`} style={{ width: 'max-content', gap: '32px' }}>
                
                {/* Original sequence for seamless loop */}
                {/* Start frame */}
                <div className="flex-shrink-0 w-80 h-52 bg-gray-800 rounded-lg border-2 border-gray-700 opacity-60 flex items-center justify-center" 
                     style={{ boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.4)' }}>
                  <div className="text-gray-400 font-mono tracking-wider">● START</div>
                </div>
                
                {/* Process Step Frames */}
                {processSteps.map((step, index) => (
                  <div
                    key={step.number}
                    className={`flex-shrink-0 w-80 h-52 bg-background rounded-lg border-4 ${
                      activeFrame >= index 
                        ? `border-${step.color}` 
                        : 'border-gray-600'
                    }`}
                    style={{
                      boxShadow: '0 8px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)'
                    }}
                  >
                    
                    {/* Frame Content */}
                    <div className="relative h-full p-6 flex flex-col justify-between">
                      
                      {/* Frame Number Badge */}
                      <div className="absolute -top-4 -left-4 w-12 h-12 bg-foreground text-background rounded-full flex items-center justify-center font-black z-10 border-3 border-white text-lg"
                           style={{ boxShadow: '0 6px 12px rgba(0,0,0,0.4)' }}>
                        {step.number}
                      </div>
                      
                      {/* Content */}
                      <div className="opacity-100">
                        
                        {/* Step Title */}
                        <h3 className="font-black text-xl leading-tight mb-4 text-foreground">
                          {step.title}
                        </h3>
                        
                        {/* Step Description */}
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                      
                      {/* Film frame edge lines */}
                      <div className="absolute left-1 top-1 bottom-1 w-px bg-gray-300/20" />
                      <div className="absolute right-1 top-1 bottom-1 w-px bg-gray-300/20" />
                      <div className="absolute top-1 left-1 right-1 h-px bg-gray-300/20" />
                      <div className="absolute bottom-1 left-1 right-1 h-px bg-gray-300/20" />
                    </div>
                  </div>
                ))}
                
                {/* End frame */}
                <div className="flex-shrink-0 w-80 h-52 bg-gray-800 rounded-lg border-2 border-gray-700 opacity-60 flex items-center justify-center"
                     style={{ boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.4)' }}>
                  <div className="text-gray-400 font-mono tracking-wider">● END</div>
                </div>
                
                {/* Duplicate set for seamless loop */}
                {/* Start frame duplicate */}
                <div className="flex-shrink-0 w-80 h-52 bg-gray-800 rounded-lg border-2 border-gray-700 opacity-60 flex items-center justify-center" 
                     style={{ boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.4)' }}>
                  <div className="text-gray-400 font-mono tracking-wider">● START</div>
                </div>
                
                {/* Process Step Frames duplicate */}
                {processSteps.map((step, index) => (
                  <div
                    key={`duplicate-${step.number}`}
                    className={`flex-shrink-0 w-80 h-52 bg-background rounded-lg border-4 ${
                      activeFrame >= index 
                        ? `border-${step.color}` 
                        : 'border-gray-600'
                    }`}
                    style={{
                      boxShadow: '0 8px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)'
                    }}
                  >
                    
                    {/* Frame Content */}
                    <div className="relative h-full p-6 flex flex-col justify-between">
                      
                      {/* Frame Number Badge */}
                      <div className="absolute -top-4 -left-4 w-12 h-12 bg-foreground text-background rounded-full flex items-center justify-center font-black z-10 border-3 border-white text-lg"
                           style={{ boxShadow: '0 6px 12px rgba(0,0,0,0.4)' }}>
                        {step.number}
                      </div>
                      
                      {/* Content */}
                      <div className="opacity-100">
                        
                        {/* Step Title */}
                        <h3 className="font-black text-xl leading-tight mb-4 text-foreground">
                          {step.title}
                        </h3>
                        
                        {/* Step Description */}
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                      
                      {/* Film frame edge lines */}
                      <div className="absolute left-1 top-1 bottom-1 w-px bg-gray-300/20" />
                      <div className="absolute right-1 top-1 bottom-1 w-px bg-gray-300/20" />
                      <div className="absolute top-1 left-1 right-1 h-px bg-gray-300/20" />
                      <div className="absolute bottom-1 left-1 right-1 h-px bg-gray-300/20" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Enhanced Projector Light Effect */}
          {activeFrame >= 0 && (
            <div className="absolute inset-0 pointer-events-none">
              <div 
                className="absolute top-1/2 left-1/2 w-48 h-48 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10"
                style={{
                  background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.4) 20%, rgba(255,255,0,0.2) 40%, transparent 60%)',
                  animation: 'projectorLight 12s ease-in-out infinite'
                }}
              />
            </div>
          )}
        </div>

        {/* Film Controls */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-6 bg-card/80 backdrop-blur-sm clean-border rounded-2xl px-8 py-4 subtle-shadow">
            
            {/* Film Speed Indicator */}
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-accent-emerald rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-foreground">36 Frames</span>
            </div>
            
            <div className="w-px h-6 bg-border" />
            
            {/* Duration */}
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-accent-blue rounded-full animate-pulse" style={{animationDelay: '0.5s'}} />
              <span className="text-sm font-semibold text-foreground">7–14 Days</span>
            </div>
            
            <div className="w-px h-6 bg-border" />
            
            {/* Quality */}
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-accent-purple rounded-full animate-pulse" style={{animationDelay: '1s'}} />
              <span className="text-sm font-semibold text-foreground">Archival Print</span>
            </div>
          </div>
        </div>

        {/* AI Generated Content Gallery */}
        <div className="mt-20">
          <div className="text-center mb-8">
            <p className="text-muted-foreground">
              A glimpse into our reference boards and test-roll selects
            </p>
          </div>
          
          {/* Gallery Image */}
          <div className="relative max-w-6xl mx-auto">
            <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-4 overflow-hidden">
              
              {/* Film grain overlay for authenticity */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                   style={{
                     backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)`,
                     backgroundSize: '4px 4px'
                   }} />
              
              {/* Main gallery image */}
              <img 
                src={storyboardImage}
                alt="Contact sheet and reference board showing OBSCURA's editorial photography selects"
                className="w-full h-auto rounded-xl"
                style={{
                  filter: 'contrast(1.05) saturate(1.1) brightness(0.95)'
                }}
              />
              
              {/* Subtle overlay gradient for depth */}
              <div className="absolute inset-4 rounded-xl pointer-events-none"
                   style={{
                     background: 'linear-gradient(135deg, rgba(37,99,235,0.03) 0%, transparent 20%, transparent 80%, rgba(124,58,237,0.03) 100%)'
                   }} />
            </div>
            
            {/* Caption */}
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground italic">
                "Patient frames, honest grain, real chemistry — every story begins on the contact sheet."
              </p>
            </div>
          </div>
        </div>

        {/* Frame-by-Frame Marquee */}
        <div className="mt-20">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-3">
              <div className="w-2 h-2 bg-accent-purple rounded-full animate-pulse" />
              <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold">
                Frame by Frame
              </span>
              <div className="w-2 h-2 bg-accent-emerald rounded-full animate-pulse" />
            </div>
            <p className="text-muted-foreground">
              Stills from recent rolls — endlessly scrolling, just like a contact sheet on a light table
            </p>
          </div>

          <div className="relative">
            {/* Edge fades */}
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-background to-transparent" />

            {/* Row 1 — scrolls left */}
            <div className="overflow-hidden mb-6">
              <div className="marquee-track flex gap-6 w-max">
                {[
                  'https://images.unsplash.com/photo-1554080353-a576cf803bda?w=600&h=400&fit=crop&auto=format',
                  'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop&auto=format',
                  'https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?w=600&h=400&fit=crop&auto=format',
                  'https://images.unsplash.com/photo-1495121605193-b116b5b9c5fe?w=600&h=400&fit=crop&auto=format',
                  'https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?w=600&h=400&fit=crop&auto=format',
                  'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600&h=400&fit=crop&auto=format',
                  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&h=400&fit=crop&auto=format',
                  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600&h=400&fit=crop&auto=format',
                ]
                  .concat([
                    'https://images.unsplash.com/photo-1554080353-a576cf803bda?w=600&h=400&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?w=600&h=400&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1495121605193-b116b5b9c5fe?w=600&h=400&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?w=600&h=400&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600&h=400&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&h=400&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600&h=400&fit=crop&auto=format',
                  ])
                  .map((src, i) => (
                    <div
                      key={`r1-${i}`}
                      className="flex-shrink-0 w-64 h-44 rounded-xl overflow-hidden bg-card border border-border shadow-md"
                    >
                      <img
                        src={src}
                        alt="OBSCURA film frame"
                        className="w-full h-full object-cover"
                        loading="lazy"
                        style={{ filter: 'sepia(8%) saturate(95%) contrast(1.02)' }}
                      />
                    </div>
                  ))}
              </div>
            </div>

            {/* Row 2 — scrolls right (reverse) */}
            <div className="overflow-hidden">
              <div className="marquee-track-slow flex gap-6 w-max">
                {[
                  'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=400&fit=crop&auto=format',
                  'https://images.unsplash.com/photo-1493957988430-a5f2e9f6c46d?w=600&h=400&fit=crop&auto=format',
                  'https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=600&h=400&fit=crop&auto=format',
                  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop&auto=format',
                  'https://images.unsplash.com/photo-1506729623306-b5a934d88b53?w=600&h=400&fit=crop&auto=format',
                  'https://images.unsplash.com/photo-1551845728-6820a30c64ef?w=600&h=400&fit=crop&auto=format',
                  'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&h=400&fit=crop&auto=format',
                  'https://images.unsplash.com/photo-1518050227004-c4cb7104d79a?w=600&h=400&fit=crop&auto=format',
                ]
                  .concat([
                    'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=400&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1493957988430-a5f2e9f6c46d?w=600&h=400&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=600&h=400&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1506729623306-b5a934d88b53?w=600&h=400&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1551845728-6820a30c64ef?w=600&h=400&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&h=400&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1518050227004-c4cb7104d79a?w=600&h=400&fit=crop&auto=format',
                  ])
                  .map((src, i) => (
                    <div
                      key={`r2-${i}`}
                      className="flex-shrink-0 w-64 h-44 rounded-xl overflow-hidden bg-card border border-border shadow-md"
                    >
                      <img
                        src={src}
                        alt="OBSCURA film frame"
                        className="w-full h-full object-cover"
                        loading="lazy"
                        style={{ filter: 'sepia(12%) saturate(90%) contrast(1.03)' }}
                      />
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </section>
  )
}