import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="py-16 bg-accent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-foreground mb-8">
                About Bradley Rollins
              </h1>
              <p className="text-xl text-secondary max-w-3xl mx-auto">
                Professional expertise and dedicated service to help you achieve your goals.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Experience & Expertise
                </h2>
                <p className="text-secondary mb-6">
                  With years of experience in the industry, I bring a wealth of knowledge 
                  and expertise to every project. My approach combines strategic thinking 
                  with practical implementation to deliver results that matter.
                </p>
                <p className="text-secondary mb-6">
                  I am committed to understanding your unique challenges and providing 
                  tailored solutions that drive success. Whether you need consulting, 
                  strategy development, or analysis, I am here to help.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <svg className="h-6 w-6 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-foreground">Strategic Planning</span>
                  </div>
                  <div className="flex items-center">
                    <svg className="h-6 w-6 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-foreground">Professional Consulting</span>
                  </div>
                  <div className="flex items-center">
                    <svg className="h-6 w-6 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-foreground">Data Analysis</span>
                  </div>
                </div>
              </div>
              <div className="bg-accent rounded-lg p-8">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Let&apos;s Work Together
                </h3>
                <p className="text-secondary mb-6">
                  Ready to take your project to the next level? I&apos;d love to hear 
                  about your goals and how I can help you achieve them.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center bg-primary hover:bg-primary-dark text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200"
                >
                  Get In Touch
                  <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
