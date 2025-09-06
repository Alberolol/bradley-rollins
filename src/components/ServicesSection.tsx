'use client'

export default function ServicesSection() {
  const services = [
    {
      title: "Service sécurisé 1",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    },
    {
      title: "Service sécurisé 2", 
      description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
    },
    {
      title: "Service sécurisé 3",
      description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
    },
    {
      title: "Service sécurisé 4",
      description: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    }
  ]

  return (
    <section className="bg-background pt-32 pb-20 relative z-40">
      <div className="w-full">
        <div className="bg-background p-12 lg:p-20 relative z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left side - Scrolling Features in Staggered 2-Column Layout */}
          <div className="w-full lg:w-2/3 min-h-screen relative z-45">
            <div className="grid grid-cols-2 gap-8" style={{ marginTop: 'calc(60vh + 4rem)' }}>
              
              {/* Column 1 (Left) */}
              <div className="space-y-16">
                {/* Box 1 - Service sécurisé 1 */}
                <div className="space-y-6">
                  <div className="w-full h-64 bg-accent-light rounded-lg flex items-center justify-center relative z-45 shadow-lg">
                    <div className="text-primary text-lg font-medium text-center">
                      {services[0].title}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl lg:text-3xl font-bold text-primary">
                      {services[0].title}
                    </h3>
                    <p className="text-secondary leading-relaxed text-base lg:text-lg">
                      {services[0].description}
                    </p>
                  </div>
                </div>
                
                {/* Box 3 - Service sécurisé 3 */}
                <div className="space-y-6 mt-32">
                  <div className="w-full h-64 bg-accent-light rounded-lg flex items-center justify-center relative z-45 shadow-lg">
                    <div className="text-primary text-lg font-medium text-center">
                      {services[2].title}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl lg:text-3xl font-bold text-primary">
                      {services[2].title}
                    </h3>
                    <p className="text-secondary leading-relaxed text-base lg:text-lg">
                      {services[2].description}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Column 2 (Right) - Offset downward */}
              <div className="space-y-16 mt-48">
                {/* Box 2 - Service sécurisé 2 */}
                <div className="space-y-6">
                  <div className="w-full h-64 bg-accent-light rounded-lg flex items-center justify-center relative z-45 shadow-lg">
                    <div className="text-primary text-lg font-medium text-center">
                      {services[1].title}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl lg:text-3xl font-bold text-primary">
                      {services[1].title}
                    </h3>
                    <p className="text-secondary leading-relaxed text-base lg:text-lg">
                      {services[1].description}
                    </p>
                  </div>
                </div>
                
                {/* Box 4 - Service sécurisé 4 */}
                <div className="space-y-6 mt-32">
                  <div className="w-full h-64 bg-accent-light rounded-lg flex items-center justify-center relative z-45 shadow-lg">
                    <div className="text-primary text-lg font-medium text-center">
                      {services[3].title}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl lg:text-3xl font-bold text-primary">
                      {services[3].title}
                    </h3>
                    <p className="text-secondary leading-relaxed text-base lg:text-lg">
                      {services[3].description}
                    </p>
                  </div>
                </div>
              </div>
              
            </div>
            
            {/* Reduced extra space to allow section to scroll away */}
            <div className="h-32"></div>
          </div>
          
          {/* Right side - Sticky Services Introduction */}
          <div className="w-full lg:w-1/3 lg:sticky lg:top-32 lg:h-fit relative z-45" style={{ alignSelf: 'flex-start' }}>
            <div className="space-y-8">
              {/* Services Label */}
              <div className="mb-8">
                <div className="bg-primary text-background px-4 py-2 text-base font-bold uppercase tracking-wider relative inline-block animate-glow-box">
                  Services
                </div>
              </div>
              
              {/* Title */}
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Nos autres{' '}
                <span className="italic text-primary">services</span>
              </h2>
              
              {/* Description */}
              <p className="text-lg text-secondary leading-relaxed">
                Découvrez notre gamme complète de services de cybersécurité conçus pour protéger votre entreprise contre toutes les menaces numériques modernes.
              </p>
              
              {/* CTA Button */}
              <div className="pt-4">
                <button className="border border-primary text-primary px-6 py-3 rounded-full hover:bg-primary hover:text-background transition-all duration-300 font-medium">
                  VOIR TOUS LES SERVICES
                </button>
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
