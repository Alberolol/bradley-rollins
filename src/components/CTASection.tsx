'use client'

export default function CTASection() {
  return (
    <section className="bg-background py-32 relative z-40">
      <div className="w-full">
        <div className="bg-background p-12 lg:p-20 relative z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center">
              
              {/* Title Text */}
              <h2 className="text-3xl lg:text-5xl font-bold text-foreground leading-tight mb-16">
                Sécurisons vos environnements de travail ensemble
              </h2>
              
              {/* Large CTA Button */}
              <div className="flex justify-center">
                <button className="w-3/5 bg-primary text-background px-12 py-16 text-4xl lg:text-8xl font-bold rounded-full hover:bg-primary-light hover:shadow-2xl transform hover:scale-105 transition-all duration-300 animate-glow-box">
                  Parlons-nous
                </button>
              </div>
              
            </div>
            
          </div>
        </div>
      </div>
    </section>
  )
}
