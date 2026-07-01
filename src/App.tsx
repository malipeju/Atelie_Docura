import { lazy, Suspense, useState, useEffect, useCallback } from 'react'

// Critical path components (loaded eagerly)
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { CustomCursor } from './components/layout/CustomCursor'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/sections/Hero'
import { LGPDBanner } from './components/layout/LGPDBanner'
import { PrivacyModal } from './components/layout/PrivacyModal'

// Analytics
import { site } from './config/contact'
import { initGA4 } from './lib/analytics'

// Lazy loaded sections (below the fold)
const About = lazy(() => import('./components/sections/About').then(m => ({ default: m.About })))
const Events = lazy(() => import('./components/sections/Events').then(m => ({ default: m.Events })))
const Differentials = lazy(() => import('./components/sections/Differentials').then(m => ({ default: m.Differentials })))
const HowItWorks = lazy(() => import('./components/sections/HowItWorks').then(m => ({ default: m.HowItWorks })))
const Gallery = lazy(() => import('./components/sections/Gallery').then(m => ({ default: m.Gallery })))
const Testimonials = lazy(() => import('./components/sections/Testimonials').then(m => ({ default: m.Testimonials })))
const Statistics = lazy(() => import('./components/sections/Statistics').then(m => ({ default: m.Statistics })))
const FAQ = lazy(() => import('./components/sections/FAQ').then(m => ({ default: m.FAQ })))
const ContactForm = lazy(() => import('./components/sections/ContactForm').then(m => ({ default: m.ContactForm })))
const FinalCTA = lazy(() => import('./components/sections/FinalCTA').then(m => ({ default: m.FinalCTA })))
const FloatingButtons = lazy(() => import('./components/layout/FloatingButtons').then(m => ({ default: m.FloatingButtons })))
const Footer = lazy(() => import('./components/layout/Footer').then(m => ({ default: m.Footer })))

// Section placeholder while loading
function SectionFallback() {
  return (
    <div className="w-full h-64 bg-cream animate-pulse flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-gold-500/30 border-t-gold-500 animate-spin" />
    </div>
  )
}

function App() {
  const [showLoader, setShowLoader] = useState(true)
  const [analyticsReady, setAnalyticsReady] = useState(false)
  const [showPrivacy, setShowPrivacy] = useState(false)

  const handleConsent = useCallback((accepted: boolean) => {
    if (accepted) {
      setAnalyticsReady(true)
    }
  }, [])

  // Inicializa GA4 apenas após consentimento
  useEffect(() => {
    if (analyticsReady) {
      initGA4(site.ga4Id)
    }
  }, [analyticsReady])

  useEffect(() => {
    // Let the Loader component handle its own exit animation
    const timer = setTimeout(() => setShowLoader(false), 2800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {showLoader && (
        <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-charcoal-900 animate-fade-in">
          <div className="text-center">
            <h1 className="font-display text-3xl md:text-4xl text-white tracking-wide mb-6">
              Ateliê da Doçura
            </h1>
            <div className="loader-line w-48 mx-auto" />
            <p className="font-script text-lg text-gold-400 mt-6 italic">
              Transformando celebrações em memórias
            </p>
          </div>
        </div>
      )}
      
      <div className={`transition-opacity duration-1000 ${showLoader ? 'opacity-0 invisible' : 'opacity-100 visible'}`}>
        <CustomCursor />
        <ScrollProgress />
        <Navbar />
        
        <ErrorBoundary>
          <Suspense fallback={<SectionFallback />}>
            <FloatingButtons />
          </Suspense>
        </ErrorBoundary>
        
        <main>
          <ErrorBoundary><Hero /></ErrorBoundary>
          <ErrorBoundary><Suspense fallback={<SectionFallback />}><About /></Suspense></ErrorBoundary>
          <ErrorBoundary><Suspense fallback={<SectionFallback />}><Events /></Suspense></ErrorBoundary>
          <ErrorBoundary><Suspense fallback={<SectionFallback />}><Differentials /></Suspense></ErrorBoundary>
          <ErrorBoundary><Suspense fallback={<SectionFallback />}><HowItWorks /></Suspense></ErrorBoundary>
          <ErrorBoundary><Suspense fallback={<SectionFallback />}><Statistics /></Suspense></ErrorBoundary>
          <ErrorBoundary><Suspense fallback={<SectionFallback />}><Gallery /></Suspense></ErrorBoundary>
          <ErrorBoundary><Suspense fallback={<SectionFallback />}><Testimonials /></Suspense></ErrorBoundary>
          <ErrorBoundary><Suspense fallback={<SectionFallback />}><FAQ /></Suspense></ErrorBoundary>
          <ErrorBoundary><Suspense fallback={<SectionFallback />}><ContactForm /></Suspense></ErrorBoundary>
          <ErrorBoundary><Suspense fallback={<SectionFallback />}><FinalCTA /></Suspense></ErrorBoundary>
        </main>
        
        <ErrorBoundary>
          <Suspense fallback={<SectionFallback />}>
            <Footer onOpenPrivacy={() => setShowPrivacy(true)} />
          </Suspense>
        </ErrorBoundary>

        {/* LGPD Cookie Consent Banner */}
        <LGPDBanner onConsent={handleConsent} onOpenPrivacy={() => setShowPrivacy(true)} />

        {/* Privacy Policy Modal */}
        <PrivacyModal isOpen={showPrivacy} onClose={() => setShowPrivacy(false)} />
      </div>
    </>
  )
}

export default App
