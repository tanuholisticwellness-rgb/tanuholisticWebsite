import { motion } from 'framer-motion'
import { FaCheck, FaTimes, FaArrowRight, FaShieldAlt, FaWhatsapp } from 'react-icons/fa'
import { PRICING_TIERS } from '../config/constants.js'
import { usePayment } from '../context/PaymentContext.jsx'

export default function Pricing() {
  const { openRegistration } = usePayment()
  return (
    <section id="pricing" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-coral-light/30 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sage-100/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-plum-100/20 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="badge badge-coral mb-4">
            Choose Your Holistic Healing Path
          </span>
          <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl mb-4">
            Pricing <span className="heading-gradient">Plans</span>
          </h2>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {PRICING_TIERS.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-2xl lg:rounded-3xl p-6 lg:p-8 transition-all duration-500 ${
                tier.popular
                  ? 'bg-sage-300 text-white shadow-sage-lg md:scale-105 z-10'
                  : 'bg-white shadow-soft hover:shadow-card-hover'
              }`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-coral-300 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-coral">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Header */}
              <div className="text-center mb-6">
                {/* Emoji */}
                <span className="text-4xl mb-4 block">{tier.emoji}</span>
                <h3 className={`text-2xl font-bold mb-2 ${tier.popular ? 'text-white' : 'text-text-heading'}`}>
                  {tier.name}
                </h3>
                <p className={`text-sm mb-4 ${tier.popular ? 'text-white/80' : 'text-text-body'}`}>
                  {tier.subtitle}
                </p>

                {/* Price - Show contact message */}
                <div className="mb-4">
                  {tier.price ? (
                    <>
                      <span className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${tier.popular ? 'text-white' : 'text-text-heading'}`}>
                        ₹{tier.price.toLocaleString()}
                      </span>
                      <span className={`text-sm ${tier.popular ? 'text-white/80' : 'text-text-muted'}`}>
                        /{tier.period}
                      </span>
                    </>
                  ) : (
                    <p className={`text-lg font-semibold ${tier.popular ? 'text-white' : 'text-sage-500'}`}>
                      Register for Price
                    </p>
                  )}
                </div>
              </div>

              {/* Features */}
              <div className="mb-8">
                <p className={`text-xs font-medium mb-3 ${tier.popular ? 'text-white/70' : 'text-text-muted'}`}>
                  {tier.includes}
                </p>
                <ul className="space-y-3">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <FaCheck className={`mt-1 flex-shrink-0 ${tier.popular ? 'text-white' : 'text-sage-400'}`} />
                      <span className={`text-sm ${tier.popular ? 'text-white/90' : 'text-text-body'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {tier.notIncluded?.length > 0 && (
                <>
                  <p className={`text-xs font-medium mt-4 mb-2 ${tier.popular ? 'text-white/60' : 'text-text-muted'}`}>
                    Not included:
                  </p>
                  <ul className="space-y-2 opacity-60">
                    {tier.notIncluded.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <FaTimes className="mt-1 flex-shrink-0 text-red-300" />
                        <span className={`text-sm ${tier.popular ? 'text-white/70' : 'text-text-muted'}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {/* CTA */}
              <button
                onClick={() => openRegistration()}
                className={`w-full py-4 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                  tier.popular
                    ? 'bg-white text-sage-500 hover:bg-white/90 shadow-lg'
                    : 'bg-sage-300 text-white hover:bg-sage-400 shadow-sage'
                }`}
              >
                {tier.cta}
                <FaArrowRight className="text-xs" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
