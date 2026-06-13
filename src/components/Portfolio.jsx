'use client'

import portfolioFeature from '@/assets/portfolio-feature.jpg'

export function Portfolio() {
  return (
    <section id="portfolio" className="relative py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-3 h-3 bg-accent-emerald rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-muted-foreground">
              Featured Work
            </span>
            <div className="w-3 h-3 bg-accent-blue rounded-full animate-pulse" />
          </div>
          
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-8">
            <span className="block mb-2">Latest Editorial</span>
          </h2>
          
          <p className="text-2xl lg:text-3xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            "Karachi Mornings" — a 35mm portrait series shot on Kodak Portra 400, exploring quiet routines in a city that never quite sleeps.
          </p>
        </div>

        {/* Featured Image */}
        <div className="max-w-6xl mx-auto">
          <div className="relative bg-card clean-border rounded-3xl overflow-hidden elevated-shadow">
            <div className="relative">
              <div className="aspect-video">
                <img
                  src={portfolioFeature}
                  alt="Photographer holding a 35mm film negative strip to warm window light"
                  className="w-full h-full object-cover rounded-t-3xl"
                  loading="lazy"
                />
              </div>
              
              <div className="absolute top-6 right-6">
                <span className="glass-effect rounded-xl px-4 py-2 text-sm font-medium text-white backdrop-blur-md">
                  New Series
                </span>
              </div>
            </div>

            <div className="p-8 lg:p-12">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-accent-purple/10 text-accent-purple px-3 py-1 rounded-full text-sm font-medium">
                    Editorial Series
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Personal Work · 2025
                  </span>
                </div>
                
                <h3 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                  Karachi Mornings
                </h3>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Twelve frames, one roll, one city waking up. Shot entirely on a Leica M6 with Kodak Portra 400, hand-developed and printed on fibre paper in our studio darkroom. A meditation on light, ritual, and the slow honesty of analog photography.
                </p>
                
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground block">Camera</span>
                    <span className="font-medium">Leica M6</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Film Stock</span>
                    <span className="font-medium">Portra 400</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Process</span>
                    <span className="font-medium">C-41, Hand Printed</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Format</span>
                    <span className="font-medium">35mm Editorial</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}