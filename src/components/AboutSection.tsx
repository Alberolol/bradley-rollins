'use client'

export default function AboutSection() {
  return (
    <section className="relative z-20">
      <div className="w-full">
        {/* Full-width card */}
        <div className="bg-background shadow-2xl p-12 lg:p-20 relative z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* À propos label with box-shadow glow */}
            <div className="mb-16">
              <div className="bg-primary text-background px-4 py-2 text-base font-bold uppercase tracking-wider relative inline-block animate-glow-box">
                À PROPOS
              </div>
            </div>
            
            {/* Single block of larger text - left aligned */}
            <div className="max-w-6xl">
              <p className="text-3xl lg:text-5xl text-foreground leading-snug font-bold text-left">
                <span className="text-primary font-medium">Bradley & Rollins</span>
                {' '}est une entreprise de cyberdéfense mettant en avant une approche axée sur{' '}
                <span className="text-primary font-medium italic">l&apos;innovation</span>
                . Nous aidons des centaines de clients au Canada à déjouer les cyberattaques en les aidant notamment à réduire leur surface d&apos;attaque afin de{' '}
                <span className="text-primary font-medium italic">sécuriser et protéger</span>
                {' '}les entreprises des cybermenaces.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
