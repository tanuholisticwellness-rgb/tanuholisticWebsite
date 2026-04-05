import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaHeart, FaBaby, FaFemale, FaMale, FaWeight, FaUserFriends, FaCheck, FaArrowRight } from 'react-icons/fa'
import ContactForm from './ContactForm.jsx'
import { openWhatsApp } from '../config/constants.js'

const colorClasses = [
  { bg: 'bg-coral-50', border: 'border-coral-200/50', icon: 'from-coral-300 to-coral-400', text: 'text-coral-400' },
  { bg: 'bg-sage-50', border: 'border-sage-200/50', icon: 'from-sage-300 to-sage-400', text: 'text-sage-500' },
  { bg: 'bg-sage-50', border: 'border-sage-200/50', icon: 'from-sage-300 to-sage-400', text: 'text-sage-500' },
  { bg: 'bg-coral-light/30', border: 'border-coral-light/50', icon: 'from-pink-300 to-coral-300', text: 'text-coral-400' },
  { bg: 'bg-coral-light/30', border: 'border-coral-light/50', icon: 'from-coral-200 to-coral-300', text: 'text-coral-400' },
  { bg: 'bg-plum-100', border: 'border-plum-200/50', icon: 'from-coral-200 to-coral-300', text: 'text-plum-500' },
  { bg: 'bg-emerald-100', border: 'border-emerald-200/50', icon: 'from-emerald-300 to-sage-400', text: 'text-emerald-500' },
  { bg: 'bg-amber-100', border: 'border-amber-200/50', icon: 'from-amber-300 to-amber-400', text: 'text-amber-500' },
]

export default function Services() {
  const [isFormOpen, setIsFormOpen] = useState(false)

  const services = [
    {
      icon: FaHeart,
      title: 'Yoga For Fertility',
      subtitle: 'For Couples Trying to Conceive',
      features: [
        'PCOD, blocked tubes',
        'Hormonal imbalance',
        'Improve fertility health',
        'Tailored for conception',
        'Structured cycle-based plan'
      ]
    },
    {
      icon: FaBaby,
      title: 'Yoga for IVF',
      subtitle: 'Boost IVF success naturally',
      features: [
        'Improve fertility health',
        'Tailored for IVF stages',
        'Supports IVF prep & progress',
        'Includes yoga and diet plan',
        'Pre & post transfer support'
      ]
    },
    {
      icon: FaFemale,
      title: "Women's Health",
      subtitle: 'Manage Gynecological Disorders',
      features: [
        'Regulates irregular periods',
        'Supports PCOD and fibroid relief',
        'Eases endometriosis discomfort',
        'Restores hormonal balance',
        'Boosts thyroid function'
      ]
    },
    {
      icon: FaBaby,
      title: 'Pregnancy Yoga',
      subtitle: 'Safe yoga for all trimesters',
      features: [
        'Trimester 1: support early pregnancy',
        'Trimester 2: promote healthy growth',
        'Trimester 3: prepare for labor',
        'Safe asanas for each stage',
        'Breathing & relaxation techniques'
      ]
    },
    {
      icon: FaMale,
      title: "Men's Health Yoga",
      subtitle: 'Boost vitality and well-being',
      features: [
        'Improves sperm health',
        'Enhances flexibility and strength',
        'Treats ED and ejaculation issues',
        'Increases libido, reduces stress',
        'Supports heart health'
      ]
    },
    {
      icon: FaHeart,
      title: 'Yoga For Postpartum',
      subtitle: 'For New Moms on the Path to Healing',
      features: [
        'Post-Delivery Recovery',
        'Strengthen Pelvic Floor',
        'Breastfeeding Support',
        'Back & Body Pain Relief',
        'Emotional wellness support'
      ]
    },
    {
      icon: FaWeight,
      title: 'Yoga For Weight Loss',
      subtitle: 'Join the 21-Day Fat Loss Challenge',
      features: [
        'Improves Sleep Quality',
        'Back & Body Pain Relief',
        'Structured daily routines',
        'Proven results',
        'Metabolism boosting asanas'
      ]
    },
    {
      icon: FaUserFriends,
      title: 'Yoga For Seniors',
      subtitle: 'Live Yoga for Senior Citizens',
      features: [
        'Increase flexibility',
        'Boost lung health & Immunity',
        'Gentle movements',
        'Age-appropriate exercises',
        'Joint pain management'
      ]
    }
  ]

  return (
    <section id="services" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-white pointer-events-none" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="badge badge-sage mb-4">
            Comprehensive Programs
          </span>
          <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl mb-4">
            Our <span className="heading-gradient">Services</span>
          </h2>
          <p className="text-lg text-text-body max-w-2xl mx-auto">
            Comprehensive yoga programs designed for your unique health journey
          </p>
        </motion.div>

        {/* Mobile: Horizontal Scroll */}
        <div className="md:hidden -mx-4 px-4">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mb-4">
            {services.map((service, index) => {
              const colors = colorClasses[index % colorClasses.length]
              const Icon = service.icon

              return (
                <div
                  key={index}
                  className="flex-shrink-0 w-[85vw] snap-center"
                >
                  <div className={`${colors.bg} rounded-2xl p-5 border ${colors.border} h-full`}>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors.icon} flex items-center justify-center text-white mb-4 shadow-md`}>
                      <Icon className="text-xl" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold mb-2 text-text-heading heading-display">{service.title}</h3>
                    <p className="text-sm text-text-body mb-4">{service.subtitle}</p>
                    <ul className="space-y-2 mb-4">
                      {service.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-text-body">
                          <FaCheck className={`${colors.text} text-[10px] mt-1 flex-shrink-0`} />
                          <span className="leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => openWhatsApp(service.title.toLowerCase().replace(/\s+/g, '_'))}
                      className="w-full btn btn-primary text-sm py-2.5"
                    >
                      Join Now
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
          <p className="text-center text-text-muted text-xs mt-2">
            ← Swipe to see all services →
          </p>
        </div>

        {/* Tablet & Desktop: Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const colors = colorClasses[index % colorClasses.length]
            const Icon = service.icon

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`${colors.bg} rounded-2xl p-4 sm:p-6 border ${colors.border} hover:shadow-card-hover transition-all duration-300 group`}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colors.icon} flex items-center justify-center text-white mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="text-2xl" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-text-heading heading-display">{service.title}</h3>
                <p className="text-sm text-text-body mb-4">{service.subtitle}</p>
                <ul className="space-y-2.5 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-text-body">
                      <FaCheck className={`${colors.text} text-[10px] mt-1 flex-shrink-0`} />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openWhatsApp(service.title.toLowerCase().replace(/\s+/g, '_'))}
                  className="w-full btn btn-primary text-sm py-2.5 group-hover:shadow-sage"
                >
                  Join Now
                  <FaArrowRight className="text-xs ml-1 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            )
          })}
        </div>

        {/* Webinar CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-sage-50 rounded-3xl p-4 sm:p-6 lg:p-8 max-w-2xl mx-auto">
            <h3 className="heading-display text-2xl mb-3">
              Watch ALL WEBINARS
            </h3>
            <p className="text-text-body mb-6 text-lg">
              Webinars At Just <span className="font-bold text-sage-300">₹249</span>
            </p>
            <div className="flex flex-wrap gap-3 justify-center mb-6">
              <span className="px-4 py-2 bg-white rounded-full text-sm text-text-body font-medium shadow-sm">Blocked Tubes</span>
              <span className="px-4 py-2 bg-white rounded-full text-sm text-text-body font-medium shadow-sm">PCOD</span>
              <span className="px-4 py-2 bg-white rounded-full text-sm text-text-body font-medium shadow-sm">Diabetes</span>
              <span className="px-4 py-2 bg-white rounded-full text-sm text-text-body font-medium shadow-sm">Endometriosis</span>
            </div>
            <button
              onClick={() => openWhatsApp('webinars')}
              className="btn btn-secondary"
            >
              Watch Now
            </button>
          </div>
        </motion.div>
      </div>

      <ContactForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </section>
  )
}
