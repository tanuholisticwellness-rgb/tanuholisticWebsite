import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaShieldAlt, FaAward, FaHeart, FaArrowRight, FaCheck, FaTimes } from 'react-icons/fa'
import { openWhatsApp, CERTIFICATIONS, USPs } from '../config/constants.js'


export default function Hero() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)

  // Image cycling state
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const heroImages = [
    '/PositionForHero/WhatsApp Image 2026-03-26 at 18.03.18.jpeg',
    '/PositionForHero/WhatsApp Image 2026-03-24 at 16.17.50 (1).jpeg',
    '/PositionForHero/WhatsApp Image 2026-03-24 at 16.17.50.jpeg',
    '/PositionForHero/WhatsApp Image 2026-03-24 at 16.17.51.jpeg',
    '/PositionForHero/WhatsApp Image 2026-03-24 at 16.18.22.jpeg',
    '/PositionForHero/WhatsApp Image 2026-03-24 at 16.18.23 (1).jpeg',
    '/PositionForHero/WhatsApp Image 2026-03-24 at 16.18.23.jpeg',
    '/PositionForHero/WhatsApp Image 2026-03-24 at 16.18.24.jpeg',
  ]

  // Auto-cycle images every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" className="relative h-full xl:h-[calc(100vh-142px)] flex items-center overflow-hidden md:pt-12 pt-8 lg:pt-0">
      {/* Background decorations - using client colors */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="blob blob-sage w-[500px] h-[500px] -top-48 -right-48 animate-float" />
        <div className="blob blob-coral w-[400px] h-[400px] bottom-20 -left-32 animate-float-slow" />
        <div className="blob blob-lavender w-[300px] h-[300px] top-1/2 left-1/3 animate-float-slower opacity-20" />
      </div>

      <div className="container-custom relative z-10 py-4 ">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="order-2 lg:order-1"
          >
            {/* Certification Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              {CERTIFICATIONS.slice(0, 3).map((cert, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm text-sage-600 text-xs font-semibold shadow-soft"
                >
                  <FaShieldAlt className="text-[10px]" />
                  {cert.name}
                </span>
              ))}
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="heading-display text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] leading-[1.1] mb-6"
            >
              Your PCOD is Not Your Fault.{' '}
              <span className="heading-gradient">
                It's Healable.
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg sm:text-xl text-text-body mb-6 leading-relaxed max-w-xl"
            >
              Gentle, science-backed yoga programs designed specifically for women's hormonal health.
              Drug-free, 100% natural methods.
            </motion.p>

            {/* USPs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              {USPs.map((usp, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-coral-light/50 text-sage-600 text-xs font-medium"
                >
                  <FaCheck className="text-[10px]" />
                  {usp.title}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <button
                onClick={() => openWhatsApp('consultation')}
                className="btn btn-primary text-base px-8 py-4 shadow-sage-lg group"
              >
                Book Free 15-Min Call
                <FaArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
              {/* <button
                onClick={() => setIsVideoModalOpen(true)}
                className="btn btn-secondary text-base px-8 py-4 group"
              >
                <FaPlay className="text-xs mr-1" />
                Watch Success Stories
              </button> */}
            </motion.div>

            {/* Trust Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <p className="text-center text-sm text-text-muted mb-6">Trusted by women across India</p>
          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 opacity-60">
            <div className="flex items-center gap-2 text-text-body">
              <FaAward className="text-xl" />
              <span className="font-medium text-sm">Yoga Alliance RYT-500</span>
            </div>
            <div className="flex items-center gap-2 text-text-body">
              <FaShieldAlt className="text-xl" />
              <span className="font-medium text-sm">Fertility Certified</span>
            </div>
            <div className="flex items-center gap-2 text-text-body">
              <span className="font-bold text-sage-300">50+</span>
              <span className="font-medium text-sm">Cities Covered</span>
            </div>
          </div>
        </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            {/* Main Image Container */}
            <div className="relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
                <img
                  src={heroImages[currentImageIndex]}
                  alt="Tanu - Yoga Therapist teaching women's wellness"
                  className="w-full h-[400px] sm:h-[450px] lg:h-[550px] object-cover"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-sage-900/30 to-transparent" />
              </div>

              {/* Floating Card - Instructor */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white rounded-2xl p-4 sm:p-6 shadow-xl max-w-[200px] sm:max-w-[240px]"
              >
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src="/Logo/test-logo.png"
                    alt="Tanu - Certified Yoga Therapist at Tanu Holistic Wellness"
                    className="w-12 h-12 rounded-full object-cover"
                    width="48"
                    height="48"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-xs text-text-muted">Certified Yoga Therapist</p>
                    <p className="font-bold text-text-heading text-sm">Tanu</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FaHeart key={i} className="text-coral-300 text-xs" />
                  ))}
                  <span className="text-xs text-text-muted ml-1">5000+ reviews</span>
                </div>
              </motion.div>

              {/* Floating Card - Programs */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 bg-sage-300 rounded-2xl p-4 sm:p-5 shadow-xl"
              >
                <p className="text-white font-bold text-2xl sm:text-3xl">10+</p>
                <p className="text-white/90 text-xs sm:text-sm">Specialized Programs</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setIsVideoModalOpen(false)}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="bg-white rounded-2xl p-4 max-w-4xl w-full aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full h-full bg-sage-800 rounded-xl flex items-center justify-center">
              <p className="text-white">Video testimonials would play here</p>
            </div>
          </motion.div>
          <button
            onClick={() => setIsVideoModalOpen(false)}
            className="absolute top-4 right-4 text-white hover:text-coral-300 transition-colors"
          >
            <FaTimes className="text-3xl" />
          </button>
        </motion.div>
      )}
    </section>
  )
}
