import { motion } from 'framer-motion'
import { FaArrowRight } from 'react-icons/fa'
import { HOW_IT_WORKS_STEPS } from '../config/constants.js'
import Picture from './Picture.jsx'

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-sage-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-coral-200/20 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-6"
        >
          <span className="badge badge-sage mb-2">
            Simple & Clear
          </span>
          <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl mb-4">
            Your Journey to Healing
          </h2>
          <p className="text-lg text-text-body max-w-2xl mx-auto">
            We make it simple. Here's exactly how we'll work together to transform your health.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative max-w-4xl mx-auto">
          {/* Connection Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-sage-200 via-sage-300 to-sage-200 -translate-y-1/2 z-0" />

          {/* Steps Grid - Desktop */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-6 lg:gap-8 relative z-10">
            {HOW_IT_WORKS_STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                <div className="bg-white rounded-3xl p-4 sm:p-6 lg:p-8 shadow-soft hover:shadow-card-hover transition-all duration-500 h-full border border-sage-100/50 group">
                  {/* Step Image */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-5xl font-bold text-sage-100 heading-display">
                      {step.number}
                    </span>
                    <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-sage group-hover:scale-110 transition-transform duration-300">
                      <Picture
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg sm:text-xl font-bold text-text-heading mb-3 heading-display">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-body leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow (Desktop only, between cards) */}
                {index < HOW_IT_WORKS_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-20">
                    <div className="w-8 h-8 rounded-full bg-white shadow-soft flex items-center justify-center">
                      <FaArrowRight className="text-sage-300 text-sm" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Mobile: Horizontal Scroll Steps */}
          <div className="lg:hidden -mx-4 px-4">
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mb-4">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="flex-shrink-0 w-[80vw] snap-center"
                >
                  <div className="bg-white rounded-2xl p-5 shadow-soft border border-sage-100/50">
                    {/* Step Number & Image */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-3xl font-bold text-sage-100 heading-display">
                        {step.number}
                      </span>
                      <div className="w-12 h-12 rounded-xl overflow-hidden shadow-md">
                        <Picture
                          src={step.image}
                          alt={step.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-base sm:text-lg font-bold text-text-heading mb-2 heading-display">
                      {step.title}
                    </h3>
                    <p className="text-sm text-text-body leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Step indicators */}
            <div className="flex justify-center gap-2 mt-2">
              {HOW_IT_WORKS_STEPS.map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full bg-sage-200"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
