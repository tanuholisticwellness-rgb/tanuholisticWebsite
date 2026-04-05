import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp, FaPhone } from 'react-icons/fa'
import { openWhatsApp } from '../config/constants.js'
import { usePayment } from '../context/PaymentContext.jsx'

export default function MobileStickyBar() {
  const { openRegistration } = usePayment()
  const [isVisible, setIsVisible] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isInFooter, setIsInFooter] = useState(false)
  const [isInVideoGallery, setIsInVideoGallery] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      // Show after scrolling 300px AND not in footer AND not in video gallery
      if (currentScrollY > 300 && !isInFooter && !isInVideoGallery) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }

      // Hide when scrolling up fast (user might want to read content)
      if (currentScrollY < lastScrollY - 100 && !isInFooter && !isInVideoGallery) {
        setIsVisible(true)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY, isInFooter, isInVideoGallery])

  useEffect(() => {
    // Intersection Observer to detect footer and video gallery visibility
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.target.id === 'media') {
            setIsInVideoGallery(entry.isIntersecting)
          }
          if (entry.target.tagName === 'FOOTER') {
            setIsInFooter(entry.isIntersecting)
          }
        })
      },
      {
        threshold: 0,
        rootMargin: '-10% 0px 0px 0px'
      }
    )

    // Find video gallery section
    const videoGallery = document.querySelector('#media')
    if (videoGallery) {
      observer.observe(videoGallery)
    }

    // Find footer element
    const footer = document.querySelector('footer')
    if (footer) {
      observer.observe(footer)
    }

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-50 lg:hidden"
        >
          {/* Main Bar */}
          <div className="bg-white/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(0,0,0,0.1)] border-t border-sage-100">
            <div className="flex items-center justify-between gap-3 p-3">
              {/* WhatsApp Button */}
              <button
                onClick={() => openWhatsApp()}
                className="btn btn-whatsapp flex-1 rounded-xl py-3 text-sm"
              >
                <FaWhatsapp className="text-lg" />
                <span>WhatsApp</span>
              </button>

              {/* Register Button */}
              <button
                onClick={() => openRegistration()}
                className="btn btn-primary flex-1 rounded-xl py-3 text-sm"
              >
                <FaPhone className="text-lg" />
                <span>Enroll Now</span>
              </button>
            </div>

            {/* Optional: Mini Info Bar */}
            <div className="px-3 pb-2 flex items-center justify-center gap-4 text-xs text-text-muted">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-sage-400" />
                5000+ Students
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-coral-300" />
                RYT-500 Certified
              </span>
            </div>
          </div>

          {/* Spacer to prevent content overlap */}
          <div className="h-[80px] lg:h-0" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
