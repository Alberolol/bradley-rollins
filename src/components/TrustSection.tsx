'use client'

export default function TrustSection() {
  // Placeholder brand names - can be replaced with actual logos later
  const brands = [
    'Microsoft',
    'Google',
    'Amazon',
    'Apple',
    'Meta',
    'Tesla',
    'Netflix'
  ]

  // Duplicate the brands array for seamless looping
  const duplicatedBrands = [...brands, ...brands]

  return (
    <section className="py-12 bg-background relative z-20 rounded-t-3xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-lg font-light text-secondary tracking-wide uppercase">
            Ils nous font confiance
          </h2>
        </div>

        {/* Sliding Carousel Container */}
        <div className="relative overflow-hidden py-4">
          {/* Gradient overlays for smooth fade effect */}
          <div className="absolute left-0 top-0 w-24 h-full bg-gradient-to-r from-background to-transparent z-10"></div>
          <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-background to-transparent z-10"></div>
          
          {/* Sliding brands */}
          <div className="flex animate-slide-left items-center">
            {duplicatedBrands.map((brand, index) => (
              <div
                key={`${brand}-${index}`}
                className="flex-shrink-0 mx-12 lg:mx-16 flex items-center justify-center"
                style={{ minWidth: '180px' }}
              >
                <div className="text-2xl lg:text-3xl font-light text-secondary opacity-60 hover:opacity-100 hover:text-primary transition-all duration-500">
                  {brand}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
