import { motion } from 'framer-motion'
import { FaCheckCircle} from 'react-icons/fa'

const process = [
  {
    step: '01',
    title: 'Enrollment',
    description: 'Choose your program and complete simple registration',
  },
  {
    step: '02',
    title: 'Consultation',
    description: '15-minute WhatsApp call to understand your unique needs',
  },
  {
    step: '03',
    title: 'Personalization',
    description: 'Receive your customized yoga + diet plan within 48 hours',
  },
  {
    step: '04',
    title: 'Transformation',
    description: 'Start your journey with ongoing support and progress tracking',
  },
]

export default function Inclusions() {
  return (
    <section id="inclusions" className="pb-14 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-sage-50 pointer-events-none" />

      <div className="container-custom relative z-10"> 

      {/* How It Works - Compact Version */}
      <motion.div
        initial={{ opacity: 0}}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-3xl p-4 sm:p-8 lg:p-12 shadow-soft"
      >
        <div className="text-center mb-8">
          <h3 className="heading-display text-2xl sm:text-3xl mb-2">
            How It Works
          </h3>
          <p className="text-text-body">
            Getting started is simple. Here's your journey in 4 steps.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {process.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center relative"
            >
              {index < process.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-sage-200" />
              )}
              <div className="relative z-10">
                <div className="w-12 sm:w-16 h-12 sm:h-16 rounded-full bg-coral-light flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl sm:text-2xl font-bold text-sage-500 heading-display">
                    {item.step}
                  </span>
                </div>
                <h4 className="font-bold text-text-heading mb-2">{item.title}</h4>
                <p className="text-sm text-text-body">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bonus Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 text-center"
      >
        <div className="inline-flex flex-wrap justify-center gap-4 bg-white/60 backdrop-blur-sm rounded-full px-6 py-4">
          <div className="flex items-center gap-2 text-sm text-text-body">
            <FaCheckCircle className="text-sage-400" />
            <span>Lifetime Access</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-body">
            <FaCheckCircle className="text-sage-400" />
            <span>WhatsApp Support</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-body">
            <FaCheckCircle className="text-sage-400" />
            <span>7-Day Refund Policy</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-body">
            <FaCheckCircle className="text-sage-400" />
            <span>Progress Tracking</span>
          </div>
        </div>
      </motion.div>
    </div>
    </section >
  )
}
