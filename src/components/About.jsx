import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FaHeart,
  FaAward,
  FaShieldAlt,
  FaCheckCircle,
  FaChevronDown,
} from 'react-icons/fa'
import { CERTIFICATIONS } from '../config/constants.js'
import Picture from './Picture.jsx'

export default function About() {
  const [showAllCerts, setShowAllCerts] = useState(false)

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background - Teal light as per client colors */}
      <div className="absolute inset-0 bg-sage-50 pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Mobile: Only Content (No Image) */}
        <div className="lg:hidden">
          {/* Header */}
          <span className="mb-4 inline-flex justify-center align-center gap-2 badge badge-teal text-base sm:text-lg font-semibold">
            <Picture src="/Logo/test-logo.png" alt="Tanu Holistic Wellness - Certified Yoga Therapist" className="w-10 h-10 rounded-full object-cover" width="40" height="40" loading="lazy" />
            About Your Instructor
          </span>
          <h2 className="heading-display text-2xl md:text-3xl lg:text-4xl mb-4 leading-tight">
            Hi, I'm <span className="heading-gradient">Tamanna</span>
          </h2>

          {/* Personal Story */}
          <div className="space-y-3 mb-6">
            <p className="text-sm text-text-body leading-relaxed">
              With over 5 years of dedicated experience. I help women and men restore balance in their bodies.helping people to achieve a healthy, balanced life through yoga and natural healing. We offer specialized classes for PCOS/PCOD, back pain, pre & post natal care and arthritis & joint pain.
            </p>
            <p className="text-sm text-text-body leading-relaxed">
              Our approach combines gentle asanas, pranayama and relaxation techniques to support healing, strength and overall well-being.
            </p>
            <blockquote className="border-l-4 border-sage-300 pl-3 py-1 italic text-sm text-text-heading">
              "My mission is to hold a safe, nurturing space where every woman and man feels seen, supported, and empowered to heal naturally."
            </blockquote>
          </div>

          {/* Certifications */}
          <div className="bg-white rounded-xl p-4 mb-4 shadow-soft">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-sage-50 flex items-center justify-center flex-shrink-0">
                <FaAward className="text-sage-500 text-base" />
              </div>
              <div>
                <p className="font-bold text-sm text-text-heading">Certifications & Training</p>
                <p className="text-xs text-text-muted">Verified credentials you can trust</p>
              </div>
            </div>

            <div className="space-y-2">
              {(showAllCerts ? CERTIFICATIONS : CERTIFICATIONS.slice(0, 3)).map((cert, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-xs text-text-body"
                >
                  <FaCheckCircle className="text-sage-400 text-[10px] flex-shrink-0" />
                  <span>{cert.name}</span>
                </div>
              ))}
            </div>
            {CERTIFICATIONS.length > 3 && (
              <button
                onClick={() => setShowAllCerts(!showAllCerts)}
                className="mt-3 flex items-center justify-center gap-1 text-sage-500 text-xs font-medium w-full py-2 rounded-lg hover:bg-sage-50 transition-colors"
              >
                {showAllCerts ? 'Show Less' : `See ${CERTIFICATIONS.length - 3} More`}
                <FaChevronDown className={`text-xs transition-transform ${showAllCerts ? 'rotate-180' : ''}`} />
              </button>
            )}
          </div>
        </div>

        {/* Desktop: Image + Content Side by Side */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative">
              <div className="rounded-4xl overflow-hidden shadow-2xl">
                <Picture
                  src="/WhatsApp Image 2026-03-30 at 19.07.44.jpeg"
                  alt="Tanu - Certified Yoga Therapist specializing in PCOD, thyroid, pregnancy yoga, and holistic women's wellness"
                  className="w-full h-[300px] sm:h-[400px] lg:h-[550px] object-cover"
                  width="600"
                  height="550"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sage-900/20 to-transparent" />
              </div>

              {/* Floating Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-8 -right-8 bg-white rounded-2xl p-6 shadow-xl max-w-[200px]"
              >
                <p className="text-5xl font-bold text-sage-300 heading-display mb-1">
                  5+
                </p>
                <p className="text-sm text-text-body">
                  Years Transforming Lives
                </p>
                <div className="flex items-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <FaHeart key={i} className="text-coral-300 text-xs" />
                  ))}
                </div>
              </motion.div>

              {/* Certification Badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="absolute -top-6 -left-6 bg-sage-300 rounded-2xl px-6 py-4 shadow-lg"
              >
                <div className="flex items-center gap-2 text-white">
                  <FaShieldAlt className="text-lg" />
                  <div>
                    <p className="font-bold text-sm">USA Alliance</p>
                    <p className="text-xs text-white/80">Yoga Therapist</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Header */}
            <span className="badge badge-teal mb-4 inline-flex text-base sm:text-lg font-semibold">
              <Picture src="/Logo/test-logo.png" alt="Tanu Holistic Wellness - Certified Yoga Therapist" className="w-12 h-12 rounded-full object-cover" width="48" height="48" loading="lazy" />
              About Your Instructor
            </span>
            <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
              Hi, I'm <span className="heading-gradient">Tamanna</span>
            </h2>

            {/* Personal Story */}
            <div className="space-y-5 mb-8">
              <p className="text-lg text-text-body leading-relaxed">
                With over 5 years of dedicated experience. I help women and men restore balance in their bodies.helping people to achieve a healthy, balanced life through yoga and natural healing. We offer specialized classes for PCOS/PCOD, back pain, pre & post natal care and arthritis & joint pain.
              </p>
              <p className="text-text-body leading-relaxed">
                Our approach combines gentle asanas, pranayama and relaxation techniques to support healing, strength and overall well-being.
              </p>
              <blockquote className="border-l-4 border-sage-300 pl-6 py-2 italic text-text-heading">
                "My mission is to hold a safe, nurturing space where every woman and man feels seen, supported, and empowered to heal naturally."
              </blockquote>
            </div>

            {/* Certifications */}
            <div className="bg-white rounded-2xl p-6 mb-8 shadow-soft">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-sage-50 flex items-center justify-center">
                  <FaAward className="text-sage-500 text-xl" />
                </div>
                <div>
                  <p className="font-bold text-text-heading">Certifications & Training</p>
                  <p className="text-sm text-text-muted">Verified credentials you can trust</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {CERTIFICATIONS.map((cert, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-sm text-text-body"
                  >
                    <FaCheckCircle className="text-sage-400 text-xs" />
                    {cert.name}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
