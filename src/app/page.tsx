import Header from '@/components/Header'
import Hero from '@/components/Hero'
import TrustSection from '@/components/TrustSection'
import AboutSection from '@/components/AboutSection'
import SOCSection from '@/components/SOCSection'
import TransitionSection from '@/components/TransitionSection'
import ServicesSection from '@/components/ServicesSection'
import ClientsSection from '@/components/ClientsSection'
import CertificationsSection from '@/components/CertificationsSection'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="relative">
        <Hero />
        <TrustSection />
        <AboutSection />
        <SOCSection />
        <TransitionSection />
        <ServicesSection />
        <ClientsSection />
        <CertificationsSection />
        <CTASection />
      </div>
      <Footer />
    </div>
  )
}
