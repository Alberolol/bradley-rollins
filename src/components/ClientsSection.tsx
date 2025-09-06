'use client'

export default function ClientsSection() {
  // Placeholder client logos - can be replaced with actual logos later
  const clients = [
    'Client 1',
    'Client 2',
    'Client 3',
    'Client 4',
    'Client 5',
    'Client 6',
    'Client 7',
    'Client 8'
  ]

  return (
    <section className="bg-background py-20 relative z-40">
      <div className="w-full">
        <div className="bg-background p-12 lg:p-20 relative z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="flex flex-col lg:flex-row gap-16 items-start">
              
              {/* Left side - Title */}
              <div className="w-full lg:w-1/3">
                {/* Clients Label */}
                <div className="mb-8">
                  <div className="bg-primary text-background px-4 py-2 text-base font-bold uppercase tracking-wider relative inline-block animate-glow-box">
                    CLIENTS
                  </div>
                </div>
                
                {/* Title */}
                <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                  Nos partenaires{' '}
                  <span className="italic text-primary">de confiance</span>
                </h2>
              </div>
              
              {/* Right side - Logo Grid */}
              <div className="w-full lg:w-2/3">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {clients.map((client, index) => (
                    <div
                      key={index}
                      className="aspect-square bg-accent rounded-lg flex items-center justify-center p-6 hover:bg-accent-light transition-colors duration-300"
                    >
                      <div className="text-secondary text-center font-medium lowercase">
                        {client}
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
