import { motion } from 'framer-motion'
import { FaWhatsapp, FaArrowRight } from 'react-icons/fa'
import { STATISTICS } from '../config/constants.js'
import { usePayment } from '../context/PaymentContext.jsx'
import ContactForm from './ContactForm.jsx'
import Picture from './Picture.jsx'
import { useState } from 'react'

export default function CTA() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const { openRegistration } = usePayment()

  return (
    <>
      {/* Final CTA Section */}
      <section id="cta" className="relative overflow-hidden">
        {/* Background with gradient - Teal */}
        <div className="absolute inset-0 bg-gradient-to-br from-sage-400 via-sage-500 to-sage-600" />

        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full" />
        </div>

        <div className="container-custom relative z-10 py-14 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-20 h-20 rounded-full bg-white/100 backdrop-blur-sm flex items-center justify-center mx-auto mb-8"
            >
              <Picture src="/Logo/test-logo.png" alt="Tanu Holistic Wellness - Certified Yoga Therapist" className="w-16 h-16 rounded-full object-cover" width="64" height="64" loading="lazy" />
            </motion.div>

            {/* Heading */}
            <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl mb-6 text-white">
              Your Journey to Healing
              <br />
              <span className="text-coral-100">Starts Today</span>
            </h2>

            {/* Subtext */}
            <p className="text-lg sm:text-xl text-white/90 mb-10 max-w-xl mx-auto leading-relaxed">
              Thousands of women have already transformed their health.
              You could be next. Take the first step - we're here to guide you.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                onClick={() => openRegistration()}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex btn btn-primary justify-center text-base px-8 py-4 shadow-xl hover:shadow-2xl"
              >
                <FaWhatsapp className="text-xl" />
                Enroll Now - Register
              </motion.button>
              <motion.button
                onClick={() => setIsFormOpen(true)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex justify-center px-8 py-4 rounded-full font-bold border-2 border-white/50 text-white bg-transparent hover:bg-white/10 transition-all gap-2 text-base"
              >
                Book Free Consultation
                <FaArrowRight className="text-sm" />
              </motion.button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 text-white/70 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-coral-200" />
                {STATISTICS.students} Students
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-coral-200" />
                {STATISTICS.successRate} Success Rate
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-coral-200" />
                {STATISTICS.yearsExperience} Years Experience
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Modal */}
      <ContactForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </>
  )
}
