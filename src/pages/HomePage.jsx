import { motion } from 'framer-motion'
import PromoBar from '../components/PromoBar.jsx'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import HowItWorks from '../components/HowItWorks.jsx'
import Programs from '../components/Programs.jsx'
import About from '../components/About.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Inclusions from '../components/Inclusions.jsx'
import Pricing from '../components/Pricing.jsx'
import CTA from '../components/CTA.jsx'
import Footer from '../components/Footer.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'
import MobileStickyBar from '../components/MobileStickyBar.jsx'
import RegistrationModal from '../components/RegistrationModal.jsx'
import PaymentModal from '../components/PaymentModal.jsx'
import MediaGallery from '../components/MediaGallery.jsx'

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* PromoBar: always visible, sticky */}
      <div className="sticky top-0 z-[60]">
        <PromoBar />
      </div>

      {/* Header: sticky below promo bar, hides on scroll down (but stays visible if menu is open) */}
      <div
        className="sticky z-50"
        style={{ top: 'var(--promo-bar-height)' }}
      >
        <Header />
      </div>

      {/* Main Sections - in order */}
      <main>
        <Hero />
        <HowItWorks />
        <Programs />
        <About />
        <Inclusions />
        <Pricing />
        <Testimonials />
        <MediaGallery />
        <CTA />
      </main>

      <Footer />

      {/* Floating Elements */}
      <WhatsAppButton />
      <MobileStickyBar />

      {/* Payment Flow Modals */}
      <RegistrationModal />
      <PaymentModal />
    </motion.div>
  )
}
