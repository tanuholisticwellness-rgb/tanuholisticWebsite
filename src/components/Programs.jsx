import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaCheck, FaArrowRight, FaClock, FaUsers } from 'react-icons/fa'
import { PROGRAMS, PROGRAM_FILTERS, openWhatsApp } from '../config/constants.js'
import { usePayment } from '../context/PaymentContext.jsx'

const colorClasses = {
  coral: {
    bg: 'bg-coral-50',
    border: 'border-coral-300/30',
    icon: 'from-coral-300 to-coral-400',
    text: 'text-coral-400',
  },
  sage: {
    bg: 'bg-sage-50',
    border: 'border-sage-200',
    icon: 'from-sage-300 to-sage-400',
    text: 'text-sage-500',
  },
  lavender: {
    bg: 'bg-sage-50',
    border: 'border-teal/30',
    icon: 'from-sage-300 to-sage-400',
    text: 'text-text-body',
  },
  blush: {
    bg: 'bg-coral-light/30',
    border: 'border-coral-light/50',
    icon: 'from-coral-200 to-pink-300',
    text: 'text-coral-400',
  },
  mint: {
    bg: 'bg-mint/20',
    border: 'border-mint/30',
    icon: 'from-emerald-300 to-sage-400',
    text: 'text-emerald-600',
  },
  teal: {
    bg: 'bg-sage-50',
    border: 'border-sage-200/30',
    icon: 'from-sage-300 to-sage-400',
    text: 'text-sage-600',
  },
}

const programDetails = {
  pcod: {
    duration: '3-6 months',
    students: '2000+',
    results: ['Regular periods', 'Balanced hormones', 'Weight management'],
    features: [
      'Personalized yoga sequence',
      'PCOD-specific diet plan',
      'Stress management techniques',
      'Weekly live sessions',
      'WhatsApp support group',
      'Progress tracking',
    ],
  },
  backpain: {
    duration: '2-4 months',
    students: '800+',
    results: ['Back pain relief', 'Sciatica management', 'Better posture'],
    features: [
      'Cervical pain relief exercises',
      'Sciatica-specific stretches',
      'Lower back strengthening',
      'Posture correction yoga',
      'Ergonomic guidance',
      'Daily stretch routines',
    ],
  },
  pregnancy: {
    duration: 'Throughout pregnancy',
    students: '800+',
    results: ['Healthier pregnancy', 'Easier labor', 'Faster recovery'],
    features: [
      'Trimester-specific classes',
      'Safe asanas for each stage',
      'Breathing techniques',
      'Labor preparation',
      'Postpartum recovery',
      'Mother-baby bonding',
    ],
  },
  arthritis: {
    duration: '3-6 months',
    students: '600+',
    results: ['Pain relief', 'Better mobility', 'Reduced stiffness'],
    features: [
      'Gentle joint mobility exercises',
      'Arthritis-specific yoga poses',
      'Pain management techniques',
      'Anti-inflammatory diet guidance',
      'Daily practice routines',
      'Progress tracking',
    ],
  },
}

export default function Programs() {
  const { openRegistration } = usePayment()
  const [activeFilter, setActiveFilter] = useState('all')
  const [expandedCard, setExpandedCard] = useState(null)

  const filteredPrograms =
    activeFilter === 'all'
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.category === activeFilter)

  const filters = PROGRAM_FILTERS

  return (
    <section id="programs" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-cream pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="badge badge-coral mb-4">
            Personalized Programs
          </span>
          <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl mb-4">
            Programs Designed for{' '}
            <span className="heading-gradient">Your Body</span>
          </h2>
          <p className="text-lg text-text-body max-w-2xl mx-auto">
            Every program is tailored to your specific condition, symptoms, and goals.
            No one-size-fits-all approaches here.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-sage-300 text-white shadow-sage'
                  : 'bg-white text-text-body hover:bg-coral-light hover:text-sage-600 border border-sage-100/50'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </motion.div>

        {/* Programs Grid - Desktop: Grid, Mobile: Horizontal Scroll */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {filteredPrograms.map((program, index) => {
            const colors = colorClasses[program.color] || colorClasses.sage
            const details = programDetails[program.id] || {}
            const isExpanded = expandedCard === program.id

            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${colors.bg} rounded-3xl overflow-hidden border ${colors.border} transition-all duration-500 group hover:shadow-card-hover hover:-translate-y-1`}
              >
                {/* Header with Image */}
                <div className="flex items-start justify-between mb-6 p-6 lg:p-8">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <img
                      src={program.image}
                      alt={`${program.name} - Yoga therapy program for ${program.description}`}
                      className="w-full h-full object-cover"
                      width="64"
                      height="64"
                      loading="lazy"
                    />
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-text-muted text-xs">
                      <FaUsers className="text-[10px]" />
                      {details.students || '500+'}
                    </div>
                  </div>
                </div>

                <div className="px-6 lg:px-8 pb-6 lg:pb-8">
                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-text-heading mb-2 heading-display">
                    {program.name}
                  </h3>
                  <p className="text-text-body text-sm">
                    {program.description}
                  </p>

                  {/* Quick Results */}
                  <div className="flex flex-wrap gap-2 mb-2">
                    {details.results?.map((result, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${colors.text} bg-white/60`}
                      >
                        {result}
                      </span>
                    ))}
                  </div>

                  {/* Duration */}
                  <div className="flex items-center gap-2 text-text-muted text-sm mb-6">
                    <FaClock className="text-[10px]" />
                    <span>Duration: {details.duration || '3 months'}</span>
                  </div>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mb-6 pt-6 border-t border-sage-100/50"
                    >
                      <p className="text-sm font-semibold text-text-heading mb-3">
                        What's Included:
                      </p>
                      <ul className="space-y-2">
                        {details.features?.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-text-body">
                            <FaCheck className={`${colors.text} text-[10px] mt-1.5 flex-shrink-0`} />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button
                      onClick={() =>
                        setExpandedCard(isExpanded ? null : program.id)
                      }
                      className="flex-1 btn btn-ghost text-sm py-2.5"
                    >
                      {isExpanded ? 'Show Less' : 'Learn'}
                    </button>
                    <button
                      onClick={() => openRegistration(program.id)}
                      className="flex-1 btn btn-primary text-sm py-2.5 group-hover:shadow-sage"
                    >
                      Join
                      <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Mobile: Horizontal Scroll Cards with Peek */}
        <div className="md:hidden -mx-4 px-4">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mb-4">
            {filteredPrograms.map((program) => {
              const colors = colorClasses[program.color] || colorClasses.sage
              const details = programDetails[program.id] || {}

              return (
                <div
                  key={program.id}
                  className="flex-shrink-0 w-[85vw] snap-center"
                >
                  <div className={`${colors.bg} rounded-2xl overflow-hidden border ${colors.border} h-full`}>
                    {/* Header with Image */}
                    <div className="flex items-start justify-between mb-4 p-5">
                      <div className="w-12 h-12 rounded-xl overflow-hidden shadow-md">
                        <img
                          src={program.image}
                          alt={`${program.name} - Yoga therapy program for ${program.description}`}
                          className="w-full h-full object-cover"
                          width="48"
                          height="48"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex items-center gap-1 text-text-muted text-xs bg-white/60 px-2 py-1 rounded-full">
                        <FaUsers className="text-[10px]" />
                        {details.students || '500+'}
                      </div>
                    </div>

                    <div className="px-5 pb-5">
                      {/* Title & Description */}
                      <h3 className="text-lg font-bold text-text-heading mb-2 heading-display">
                        {program.name}
                      </h3>
                      <p className="text-text-body text-xs line-clamp-2">
                        {program.description}
                      </p>

                      {/* Quick Results */}
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {details.results?.slice(0, 2).map((result, i) => (
                          <span
                            key={i}
                            className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${colors.text} bg-white/60`}
                          >
                            {result}
                          </span>
                        ))}
                      </div>

                      {/* Duration */}
                      <div className="flex items-center gap-1.5 text-text-muted text-xs mb-4">
                        <FaClock className="text-[10px]" />
                        <span>{details.duration || '3 months'}</span>
                      </div>

                      {/* CTA */}
                      <button
                        onClick={() => openRegistration(program.id)}
                        className="w-full btn btn-primary text-sm py-2.5"
                      >
                        Join
                        <FaArrowRight className="text-xs ml-1" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Swipe hint */}
          <p className="text-center text-text-muted text-xs mt-6">
            ← Swipe to see all programs →
          </p>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-2"
        >
          <p className="text-text-body mb-2">
            Not sure which program is right for you?
          </p>
          <button
            onClick={() => openWhatsApp('consultation')}
            className="btn btn-secondary"
          >
            Get Free Program Recommendation
          </button>
        </motion.div>
      </div>
    </section>
  )
}
