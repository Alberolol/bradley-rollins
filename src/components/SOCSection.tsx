'use client'

export default function SOCSection() {
  const socFeatures = [
    {
      title: "Centre de sécurité",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    },
    {
      title: "Contrôle et surveillance", 
      description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
    },
    {
      title: "Centre d'appel bilingue",
      description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
    },
    {
      title: "Notre offre",
      description: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    }
  ]

  return (
    <section className="bg-background pt-32 pb-20 relative z-40">
      <div className="w-full">
        <div className="bg-background p-12 lg:p-20 relative z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left side - Sticky SOC Introduction */}
          <div className="w-full lg:w-1/3 lg:sticky lg:top-32 lg:h-fit relative z-45" style={{ alignSelf: 'flex-start' }}>
            <div className="space-y-8">
              {/* SOC Label */}
              <div className="mb-8">
                <div className="bg-primary text-background px-4 py-2 text-base font-bold uppercase tracking-wider relative inline-block animate-glow-box">
                  SOC
                </div>
              </div>
              
              {/* Title */}
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Notre solution{' '}
                <span className="italic text-primary">innovante</span>
              </h2>
              
              {/* Description */}
              <p className="text-lg text-secondary leading-relaxed">
                Notre SOC (Centre d&apos;opérations de sécurité) offre une surveillance 24/7/365 de votre environnement afin d&apos;identifier toute activité malveillante et pouvoir prendre des mesures de protection rapides et nécessaires.
              </p>
              
              {/* CTA Button */}
              <div className="pt-4">
                <button className="border border-primary text-primary px-6 py-3 rounded-full hover:bg-primary hover:text-background transition-all duration-300 font-medium">
                  EN SAVOIR PLUS
                </button>
              </div>
            </div>
          </div>
          
          {/* Right side - Scrolling Features in Staggered 2-Column Layout */}
          <div className="w-full lg:w-2/3 min-h-screen relative z-45">
            <div className="grid grid-cols-2 gap-8" style={{ marginTop: 'calc(60vh + 4rem)' }}>
              
              {/* Column 1 (Left) */}
              <div className="space-y-16">
                {/* Box 1 - Centre de sécurité */}
                <div className="space-y-6">
                  <div className="w-full h-64 bg-accent-light rounded-lg overflow-hidden relative z-45 shadow-lg">
                    <img 
                      src="/media/images/gallery/SecurityCenter.png" 
                      alt="Centre de sécurité"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl lg:text-3xl font-bold text-primary">
                      {socFeatures[0].title}
                    </h3>
                    <p className="text-secondary leading-relaxed text-base lg:text-lg">
                      {socFeatures[0].description}
                    </p>
                  </div>
                </div>
                
                {/* Box 3 - Centre d'appel bilingue */}
                <div className="space-y-6 mt-32">
                  <div className="w-full h-64 bg-accent-light rounded-lg overflow-hidden relative z-45 shadow-lg">
                    <img 
                      src="/media/images/gallery/centredappel-min.png" 
                      alt="Centre d'appel bilingue"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl lg:text-3xl font-bold text-primary">
                      {socFeatures[2].title}
                    </h3>
                    <p className="text-secondary leading-relaxed text-base lg:text-lg">
                      {socFeatures[2].description}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Column 2 (Right) - Offset downward */}
              <div className="space-y-16 mt-48">
                {/* Box 2 - Contrôle et surveillance */}
                <div className="space-y-6">
                  <div className="w-full h-64 bg-accent-light rounded-lg overflow-hidden relative z-45 shadow-lg">
                    <img 
                      src="/media/images/gallery/controle et surveillance.png" 
                      alt="Contrôle et surveillance"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl lg:text-3xl font-bold text-primary">
                      {socFeatures[1].title}
                    </h3>
                    <p className="text-secondary leading-relaxed text-base lg:text-lg">
                      {socFeatures[1].description}
                    </p>
                  </div>
                </div>
                
                {/* Box 4 - Notre offre */}
                <div className="space-y-6 mt-32">
                  <div className="w-full h-64 bg-accent-light rounded-lg overflow-hidden relative z-45 shadow-lg">
                    <img 
                      src="/media/images/gallery/notreoffre-min.png" 
                      alt="Notre offre"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl lg:text-3xl font-bold text-primary">
                      {socFeatures[3].title}
                    </h3>
                    <p className="text-secondary leading-relaxed text-base lg:text-lg">
                      {socFeatures[3].description}
                    </p>
                  </div>
                </div>
              </div>
              
            </div>
            
            {/* Reduced extra space to allow section to scroll away */}
            <div className="h-32"></div>
          </div>
          
        </div>
        
          </div>
        </div>
      </div>
    </section>
  )
}
