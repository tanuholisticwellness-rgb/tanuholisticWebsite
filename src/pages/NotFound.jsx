import { motion } from 'framer-motion'
import { FaHome, FaWhatsapp, FaArrowLeft } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { openWhatsApp, SITE_CONFIG } from '../config/constants.js'

export default function NotFound() {
  const navigate = useNavigate()

  const handleNavigation = (path) => {
    if (path.startsWith('#')) {
      // Navigate to home page first, then scroll to section
      navigate('/')
      // Use setTimeout to ensure the home page loads before scrolling
      setTimeout(() => {
        const element = document.getElementById(path.replace('#', ''))
        element?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      // Navigate to regular route
      navigate(path)
    }
  }
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl mx-auto"
      >
        {/* 404 Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <div className="text-7xl sm:text-8xl lg:text-9xl font-bold bg-gradient-to-r from-sage-400 to-plum-500 bg-clip-text text-transparent">
              404
            </div>
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 text-4xl"
            >
              🧘‍♀️
            </motion.div>
          </div>
        </motion.div>

        {/* Error Message */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-sage-800 mb-4"
        >
          Page Not Found
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-lg text-sage-600 mb-8 leading-relaxed"
        >
          Looks like you've wandered off the yoga mat! 
          <br className="hidden sm:block" />
          Let's get you back to your wellness journey.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            to="/"
            className="btn btn-primary flex items-center gap-2 px-8 py-4"
          >
            <FaHome />
            Back to Home
          </Link>

          <button
            onClick={() => openWhatsApp('general')}
            className="btn btn-whatsapp flex items-center gap-2 px-8 py-4"
          >
            <FaWhatsapp />
            Get Help
          </button>

          <button
            onClick={() => window.history.back()}
            className="btn btn-ghost flex items-center gap-2 px-8 py-4"
          >
            <FaArrowLeft />
            Go Back
          </button>
        </motion.div>

        {/* Helpful Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-12 bg-white rounded-3xl p-6 shadow-soft border border-sage-200"
        >
          <h3 className="font-bold text-sage-700 mb-4">Looking for something specific?</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
            {[
              { name: 'Programs', href: '#programs' },
              { name: 'About', href: '#about' },
              { name: 'Testimonials', href: '#testimonials' },
              { name: 'Pricing', href: '#pricing' },
            ].map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavigation(link.href)}
                className="text-sage-600 hover:text-sage-400 transition-colors py-2 px-3 rounded-lg hover:bg-sage-50"
              >
                {link.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="mt-8 text-sm text-sage-500"
        >
          <p>Need assistance? Reach out to us:</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-2">
            <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-sage-700 transition-colors">
              {SITE_CONFIG.email}
            </a>
            <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-sage-700 transition-colors">
              {SITE_CONFIG.phone}
            </a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
