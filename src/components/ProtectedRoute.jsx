import { Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaLock, FaWhatsapp, FaArrowLeft } from 'react-icons/fa'
import { openWhatsApp, SITE_CONFIG } from '../config/constants.js'

export default function ProtectedRoute({ children, isAuthenticated = false }) {
  if (!isAuthenticated) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-cream flex items-center justify-center px-4"
      >
        <div className="text-center max-w-md mx-auto bg-white rounded-3xl p-4 sm:p-6 lg:p-8 shadow-soft border border-sage-200">
          <div className="w-20 h-20 rounded-full bg-sage-100 flex items-center justify-center mx-auto mb-6">
            <FaLock className="text-sage-600 text-3xl" />
          </div>
          
          <h2 className="text-xl sm:text-2xl font-bold text-sage-800 mb-4">
            Premium Content
          </h2>
          
          <p className="text-sage-600 mb-6 leading-relaxed">
            This content is available exclusively for our program members. 
            Join our wellness community to unlock all features.
          </p>

          <div className="space-y-3">
            <button
              onClick={() => openWhatsApp('general')}
              className="w-full btn btn-primary flex items-center justify-center gap-2"
            >
              <FaWhatsapp />
              Join Our Program
            </button>

            <button
              onClick={() => window.history.back()}
              className="w-full btn btn-ghost flex items-center justify-center gap-2"
            >
              <FaArrowLeft />
              Go Back
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-sage-200">
            <p className="text-sm text-sage-500">
              Already a member?{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-sage-600 hover:text-sage-700 font-medium">
                Contact us for access
              </a>
            </p>
          </div>
        </div>
      </motion.div>
    )
  }

  return children
}
