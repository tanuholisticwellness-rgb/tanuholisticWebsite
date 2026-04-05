import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaUser, FaPhone, FaEnvelope, FaClipboardList, FaChevronRight, FaCheckCircle, FaSpinner } from 'react-icons/fa'
import { usePayment, PAYMENT_PLANS } from '../context/PaymentContext.jsx'
import { WHATSAPP_NUMBER } from '../config/constants.js'
import { sendRegistrationNotification } from '../utils/notifications.js'
import { submitRegistration } from '../utils/sheetMonkey.js'

const PLAN_NAMES = {
  foundation: 'Foundation - PCOD/PCOS Balance',
  advance: 'Advance - PCOD Healing & Fertility',
  elite: 'Elite - PCOD Reversal & Natural Conception',
}

export default function RegistrationModal() {
  const { isModalOpen, preselectedPlan, closeAll, proceedToPayment, setRegistrationData, comingFromPayment, registrationData } = usePayment()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    program: preselectedPlan || '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'loading' | 'success' | 'error' | null

  useEffect(() => {
    if (!isModalOpen) {
      setStep(1)
      setFormData({ name: '', phone: '', email: '', program: preselectedPlan || '', message: '' })
      setErrors({})
    } else if (comingFromPayment && registrationData) {
      // Coming back from payment - stay on step 2 and restore data
      setStep(2)
      setFormData(registrationData)
      setErrors({})
    } else {
      // Normal modal open - start from step 1
      setStep(1)
      // Auto-select preselected plan from program card
      if (preselectedPlan) {
        setFormData(prev => ({ ...prev, program: preselectedPlan }))
      }
    }
  }, [isModalOpen, comingFromPayment, preselectedPlan, registrationData])

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isModalOpen])

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Enter a valid 10-digit phone number'
    }
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address'
    }
    if (!formData.program) newErrors.program = 'Please select a program'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = async () => {
    if (!validate()) return

    setIsSubmitting(true)
    setSubmitStatus('loading')

    const notificationData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      program: PLAN_NAMES[formData.program] || formData.program,
      message: formData.message,
    }

    try {
      // 1. Submit to SheetMonkey (Google Sheet + email)
      const sheetResult = await submitRegistration(notificationData)

      // 2. Open WhatsApp with details
      sendRegistrationNotification(notificationData)

      if (sheetResult.success) {
        setSubmitStatus('success')
        setRegistrationData(formData)
        setTimeout(() => {
          setIsSubmitting(false)
          setSubmitStatus(null)
          setStep(2)
        }, 1500)
      } else {
        // Still proceed even if SheetMonkey fails — WhatsApp notification went through
        setRegistrationData(formData)
        setTimeout(() => {
          setIsSubmitting(false)
          setSubmitStatus(null)
          setStep(2)
        }, 800)
      }
    } catch (error) {
      // On error, still proceed via WhatsApp
      sendRegistrationNotification(notificationData)
      setRegistrationData(formData)
      setTimeout(() => {
        setIsSubmitting(false)
        setSubmitStatus(null)
        setStep(2)
      }, 800)
    }
  }

  const handleSubmit = (plan) => {
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      proceedToPayment(plan)
    }, 800)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  return (
    <AnimatePresence>
      {isModalOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-plum-800/60 backdrop-blur-sm z-[100]"
            onClick={closeAll}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto pointer-events-auto shadow-2xl">
              <div className="sticky top-0 bg-white rounded-t-3xl px-6 pt-6 pb-4 border-b border-sand/50 z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {step === 2 ? (
                        <>
                          <button onClick={() => setStep(1)} className="text-sm text-sage-500 hover:text-sage-700">← Back</button>
                          <span className="text-text-muted">|</span>
                          <span className="text-sm font-semibold text-sage-600">Step 2 of 2</span>
                        </>
                      ) : (
                        <span className="text-sm font-semibold text-sage-600">Step 1 of 2</span>
                      )}
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-plum-700">
                      {step === 1 ? 'Register to Continue' : 'Choose Your Plan'}
                    </h2>
                  </div>
                  <button onClick={closeAll} className="w-8 h-8 rounded-full bg-sand/50 hover:bg-sand flex items-center justify-center text-text-muted hover:text-plum-700 transition-colors">
                    <FaTimes />
                  </button>
                </div>
                <div className="mt-3 h-1.5 bg-sand/50 rounded-full overflow-hidden">
                  <motion.div className="h-full bg-sage-300 rounded-full" animate={{ width: step === 1 ? '50%' : '100%' }} transition={{ duration: 0.4 }} />
                </div>
              </div>

              {step === 1 && (
                <div className="px-6 py-5">
                  <p className="text-sm text-text-muted mb-5">Fill in your details to see pricing and proceed with payment.</p>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">Full Name *</label>
                      <div className="relative">
                        <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-text-light text-sm" />
                        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name"
                          className={`input pl-10 ${errors.name ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : ''}`} />
                      </div>
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">Phone Number *</label>
                      <div className="relative">
                        <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-text-light text-sm" />
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 XXXXXXXXXX"
                          className={`input pl-10 ${errors.phone ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : ''}`} />
                      </div>
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">Email Address *</label>
                      <div className="relative">
                        <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-text-light text-sm" />
                        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com"
                          className={`input pl-10 ${errors.email ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : ''}`} />
                      </div>
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">Select Program *</label>
                      <div className="relative">
                        <FaClipboardList className="absolute left-3 top-1/2 -translate-y-1/2 text-text-light text-sm" />
                        <select name="program" value={formData.program} onChange={handleChange}
                          className={`input pl-10 appearance-none ${errors.program ? 'border-red-300' : ''}`}>
                          <option value="">Choose a program...</option>
                          <option value="foundation">Foundation - PCOD/PCOS Balance</option>
                          <option value="advance">Advance - PCOD Healing & Fertility</option>
                          <option value="elite">Elite - PCOD Reversal & Natural Conception</option>
                        </select>
                        <FaChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 text-text-light text-xs rotate-90 pointer-events-none" />
                      </div>
                      {errors.program && <p className="text-xs text-red-500 mt-1">{errors.program}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">
                        Health Concerns <span className="text-text-light font-normal">(optional)</span>
                      </label>
                      <textarea name="message" value={formData.message} onChange={handleChange} rows="1.5"
                        placeholder="Tell us briefly about your health goals..." className="input resize-none" />
                    </div>
                  </div>
                  <button onClick={handleNext} className="w-full btn btn-primary mt-6 py-3.5">
                    {isSubmitting ? (
                      <>
                        <FaSpinner className="animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>Register Now <FaChevronRight /></>
                    )}
                  </button>
                  <p className="text-xs text-center text-text-muted mt-3">By registering, you agree to receive WhatsApp updates.</p>
                </div>
              )}

              {step === 2 && (
                <div className="px-6 py-5">
                  <p className="text-sm text-text-muted mb-5">Fill in your details to see pricing and proceed with payment.</p>
                  <div className="bg-sage-50 rounded-2xl p-4 mb-5 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-sage-100 flex items-center justify-center flex-shrink-0">
                      <FaUser className="text-sage-500 text-sm" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-sage-700 truncate">{formData.name}</p>
                      <p className="text-xs text-sage-400 truncate">{formData.email}</p>
                    </div>
                    <FaCheckCircle className="text-sage-400 text-lg flex-shrink-0" />
                  </div>
                  <p className="text-sm text-text-muted mb-4">Choose your plan:</p>
                  <div className="space-y-3">
                    {PAYMENT_PLANS.map((plan) => (
                      <motion.button
                        key={plan.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={() => handleSubmit(plan)}
                        disabled={isSubmitting}
                        className="w-full text-left rounded-2xl border-2 border-sage-200 hover:border-sage-300 bg-white p-4 transition-all duration-200 hover:shadow-md group"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-bold text-plum-700">{plan.name}</p>
                            <p className="text-xs text-text-muted mt-0.5">{plan.subtitle}</p>
                          </div>
                          <div className="text-right flex-shrink-0 ml-3">
                            <p className="text-2xl font-bold text-sage-500">₹{plan.amount.toLocaleString()}</p>
                            <p className="text-xs text-sage-400">one-time</p>
                          </div>
                        </div>
                        <p className="mt-3 text-xs text-sage-500 group-hover:text-sage-600 transition-colors">Tap to proceed to payment →</p>
                      </motion.button>
                    ))}
                  </div>
                  {isSubmitting && (
                    <div className="mt-4 text-center">
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-sage-50 rounded-full">
                        <div className="w-3 h-3 rounded-full bg-sage-400 animate-pulse" />
                        <span className="text-sm text-sage-600">Processing...</span>
                      </div>
                    </div>
                  )}
                  <p className="text-xs text-center text-text-muted mt-6">By selecting a plan, you agree to proceed with payment.</p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
