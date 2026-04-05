import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronDown, FaComments } from 'react-icons/fa'
import { FAQ_QUESTIONS, openWhatsApp } from '../config/constants.js'
import { buildFAQSchema } from '../config/seo.js'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  // Inject FAQ schema for Google rich results
  useEffect(() => {
    const schema = buildFAQSchema(FAQ_QUESTIONS)
    const existing = document.querySelector('#faq-schema')
    if (existing) return

    const script = document.createElement('script')
    script.id = 'faq-schema'
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(schema)
    document.head.appendChild(script)

    return () => {
      const el = document.querySelector('#faq-schema')
      if (el) el.remove()
    }
  }, [])

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-cream pointer-events-none" />

      <div className="container-custom relative z-10 max-w-4xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="badge badge-sage mb-4">
            <FaComments className="text-xs" />
            Common Questions
          </span>
          <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl mb-4">
            Frequently Asked <span className="heading-gradient">Questions</span>
          </h2>
          <p className="text-lg text-text-body max-w-2xl mx-auto">
            Everything you need to know before getting started.
            Still have questions? We're just a message away.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {FAQ_QUESTIONS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl shadow-soft overflow-hidden border border-sage-100/50"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-sage-50/30 transition-colors"
              >
                <span className="font-semibold text-text-heading pr-4">
                  {item.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    openIndex === index ? 'bg-sage-300 text-white' : 'bg-coral-light text-sage-500'
                  }`}
                >
                  <FaChevronDown className="text-sm" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-2 text-text-body leading-relaxed border-t border-sage-100/50">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Still Have Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center bg-sage-50 rounded-3xl p-4 sm:p-6 lg:p-8"
        >
          <h3 className="heading-display text-xl sm:text-2xl mb-4">
            Still Have Questions?
          </h3>
          <p className="text-text-body mb-6 max-w-lg mx-auto">
            We understand that every situation is unique. Send us a message and we'll get back to you within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => openWhatsApp()}
              className="btn btn-whatsapp"
            >
              Chat on WhatsApp
            </button>
            <button
              onClick={() => openWhatsApp('consultation')}
              className="btn btn-primary"
            >
              Book Free Call
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
