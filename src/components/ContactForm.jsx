import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaUser, FaEnvelope, FaPhone, FaComment, FaCheckCircle } from 'react-icons/fa'
import { sendContactNotification } from '../utils/notifications.js'
import PropTypes from 'prop-types'
import { openWhatsApp, PROGRAMS } from '../config/constants.js'

export default function ContactForm({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Send contact details to both WhatsApp and Email
      sendContactNotification(formData)

      // Show success message
      setSuccess(true)
      setFormData({
        name: '',
        email: '',
        phone: '',
        program: '',
        message: ''
      })

      setTimeout(() => {
        setSuccess(false)
        onClose()
      }, 3000)
    } catch (err) {
      console.error('Error:', err)
      setError('Failed to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header - Teal gradient */}
          <div className="bg-gradient-to-r from-sage-400 to-sage-500 text-white p-6 rounded-t-3xl relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/80 hover:text-white hover:bg-white/20 p-2 rounded-full transition-all"
            >
              <FaTimes className="text-xl" />
            </button>
            <h2 className="text-xl sm:text-2xl font-bold mb-2 heading-display">Book Free Consultation</h2>
            <p className="text-white/90 text-sm">Fill out the form and we'll reach out to you within 24 hours!</p>
          </div>

          {/* Success Message */}
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-sage-50 border border-sage-200 text-sage-700 p-4 m-6 rounded-xl flex items-center gap-3"
            >
              <FaCheckCircle className="text-2xl text-sage-500" />
              <div>
                <p className="font-bold">Check WhatsApp!</p>
                <p className="text-sm">We've opened WhatsApp with your message. Send it to complete your inquiry!</p>
              </div>
            </motion.div>
          )}

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 border border-red-200 text-red-700 p-4 m-6 rounded-xl"
            >
              <p className="font-bold">Error</p>
              <p className="text-sm">{error}</p>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-text-heading mb-2">
                Full Name <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input pl-11"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-text-heading mb-2">
                Email Address <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="input pl-11"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-text-heading mb-2">
                Phone Number <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="input pl-11"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
            </div>

            {/* Program Selection */}
            <div>
              <label className="block text-sm font-semibold text-text-heading mb-2">
                Interested Program <span className="text-red-400">*</span>
              </label>
              <select
                name="program"
                value={formData.program}
                onChange={handleChange}
                required
                className="input"
              >
                <option value="">Choose a program...</option>
                {PROGRAMS.map((program) => (
                  <option key={program.id} value={program.name}>{program.name}</option>
                ))}
                <option value="Not sure">Not sure yet</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-semibold text-text-heading mb-2">
                Message (Optional)
              </label>
              <div className="relative">
                <FaComment className="absolute left-4 top-4 text-text-muted" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="1"
                  className="input pl-11 resize-none"
                  placeholder="Tell us about your health goals or any questions..."
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn btn-whatsapp py-4 text-base font-bold"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </span>
              ) : (
                'Send via WhatsApp'
              )}
            </button>

            <p className="text-xs text-center text-text-muted">
              Your information is secure. We'll never share it without your consent.
            </p>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

ContactForm.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired
}
