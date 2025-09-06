'use client'

export default function CertificationsSection() {
  const certifications = [
    {
      acronym: 'CISM',
      title: 'Certified Information Security Manager',
      logo: '/media/logos/isaca.png',
      alt: 'ISACA CISM Certification'
    },
    {
      acronym: 'CISSP',
      title: 'Certified Information Systems Security',
      logo: '/media/logos/CISSP.png',
      alt: 'CISSP Certification'
    },
    {
      acronym: 'PCSM',
      title: 'Professional Cloud Service Manager',
      logo: '/media/logos/PCSM.png',
      alt: 'PCSM Certification'
    },
    {
      acronym: 'CEH',
      title: 'Certified Ethical Hacker',
      logo: '/media/logos/cEH.png',
      alt: 'CEH Certification'
    },
    {
      acronym: 'CDPSE',
      title: 'Certified Data Privacy Solutions Engineer',
      logo: '/media/logos/cdpse.png',
      alt: 'CDPSE Certification'
    }
  ]

  return (
    <section className="bg-background py-20 relative z-40">
      <div className="w-full">
        <div className="bg-background p-12 lg:p-20 relative z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="flex flex-col lg:flex-row gap-16 items-start">
              
              {/* Left side - Title */}
              <div className="w-full lg:w-1/3">
                {/* Reconnaissance Label */}
                <div className="mb-8">
                  <div className="bg-primary text-background px-4 py-2 text-base font-bold uppercase tracking-wider relative inline-block animate-glow-box">
                    RECONNAISSANCE
                  </div>
                </div>
                
                {/* Title */}
                <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                  Nos{' '}
                  <span className="italic text-primary">certifications</span>
                </h2>
              </div>
              
              {/* Right side - Certifications List */}
              <div className="w-full lg:w-2/3">
                <div className="space-y-0">
                  {certifications.map((cert, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-4 px-6 border-b border-accent-light/30 hover:bg-accent/20 transition-colors duration-300 group"
                    >
                      {/* Left side - Certification Info */}
                      <div className="flex-1">
                        <h3 className="text-2xl lg:text-3xl font-bold text-primary mb-2">
                          {cert.acronym}
                        </h3>
                        <p className="text-secondary text-lg">
                          {cert.title}
                        </p>
                      </div>
                      
                      {/* Right side - Logo */}
                      <div className="ml-8 flex-shrink-0">
                        <div className="w-32 h-20 lg:w-40 lg:h-24 flex items-center justify-center">
                          <img
                            src={cert.logo}
                            alt={cert.alt}
                            className={`max-w-full max-h-full object-contain group-hover:scale-110 transition-all duration-300 ${
                              index === 2 || index === 3 ? 'filter invert' : ''
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
            </div>
            
          </div>
        </div>
      </div>
    </section>
  )
}
