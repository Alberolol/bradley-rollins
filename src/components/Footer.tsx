'use client'

import Image from 'next/image'

export default function Footer() {
  const navigationItems = [
    { name: 'Accueil', href: '#' },
    { name: 'SOC', href: '#' },
    { name: 'Services', href: '#' },
    { name: 'À propos', href: '#' },
    { name: 'Contact', href: '#' }
  ]

  return (
    <footer className="bg-background text-foreground relative z-40">
      {/* Thin line on top */}
      <div className="border-t border-accent-light/30"></div>
      
      <div className="py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-2">
            
            {/* Logo */}
            <div className="flex items-center">
              <Image
                src="/media/logos/BradleyRollinsLogo.avif"
                alt="Bradley & Rollins Logo"
                width={48}
                height={48}
                className="object-contain"
              />
              <span className="ml-3 text-xl font-bold text-primary">
                Bradley & Rollins
              </span>
            </div>
            
            {/* Simple Sitemap */}
            <nav className="flex flex-wrap items-center gap-6">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-secondary hover:text-primary transition-colors duration-300 text-sm"
                >
                  {item.name}
                </a>
              ))}
            </nav>
            
          </div>
          
          {/* Copyright */}
          <div className="mt-2 text-center">
            <p className="text-secondary text-xs">
              © 2024 Bradley & Rollins. Tous droits réservés.
            </p>
          </div>
          
        </div>
      </div>
    </footer>
  )
}
