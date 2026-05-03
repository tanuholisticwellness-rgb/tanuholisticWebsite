import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp, FaShieldAlt, FaCheck, FaCopy, FaTimes, FaSpinner } from 'react-icons/fa'
import { usePayment } from '../context/PaymentContext.jsx'
import { WHATSAPP_NUMBER, WHATSAPP_COUNTRY_CODE, SITE_CONFIG } from '../config/constants.js'
import { sendPaymentNotification } from '../utils/notifications.js'
import { submitPayment } from '../utils/sheetMonkey.js'

// ============================================================
// ⚠️  EDIT THESE VALUES
// ============================================================
const PAYMENT_CONFIG = {
  upiId: 'kumaritamnna9099@okhdfcbank',
  upiName: 'ITANNA INDIA',
}

// ============================================================
// QR CODE APPS - all 4 apps with their QR images
// ============================================================
const QR_APPS = [
  {
    id: 'phonepe',
    name: 'PhonePe',
    bgColor: 'from-purple-500 to-purple-700',
    ringColor: 'ring-purple-300',
    qrImage: '/Payment/1.png',
    upi: 'kumaritamnna9099@okhdfcbank',
  },
  {
    id: 'gpay',
    name: 'Google Pay',
    bgColor: 'from-blue-500 to-blue-700',
    ringColor: 'ring-blue-300',
    qrImage: '/Payment/2.png',
    upi: 'kumaritamnna9099@okhdfcbank',
  },
  {
    id: 'paytm',
    name: 'Paytm',
    bgColor: 'from-sky-500 to-sky-700',
    ringColor: 'ring-sky-300',
    qrImage: '/Payment/3.png',
    upi: 'kumaritamnna9099@okhdfcbank',
  },
  {
    id: 'bhim',
    name: 'BHIM UPI',
    bgColor: 'from-orange-500 to-orange-700',
    ringColor: 'ring-orange-300',
    qrImage: '/Payment/4.png',
    upi: 'kumaritamnna9099@okhdfcbank',
  },
]

// ============================================================
// COPY BUTTON
// ============================================================
function CopyButton({ text, label }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sage-100 hover:bg-sage-200 text-sage-600 text-xs font-medium transition-all duration-200 active:scale-95"
    >
      {copied ? <FaCheck className="text-green-500" /> : <FaCopy />}
      {copied ? 'Copied!' : label || 'Copy'}
    </button>
  )
}

// ============================================================
// PAYMENT MODAL
// ============================================================
export default function PaymentModal() {
  const { showPayment, selectedPlan, registrationData, closeAll, backToPlanSelection } = usePayment()
  const [activeTab, setActiveTab] = useState('phonepe')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (showPayment) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [showPayment])

  useEffect(() => {
    if (!showPayment) {
      setActiveTab('phonepe')
    }
  }, [showPayment])

  if (!showPayment) return null

  const plan = selectedPlan
  const amount = plan?.amount || null
  const activeApp = QR_APPS.find(a => a.id === activeTab)

  // ============================================================
  // HANDLERS
  // ============================================================
  const handleUPI = () => {
    const { upiId, upiName } = PAYMENT_CONFIG
    const upiUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(upiName)}&cu=INR${amount ? `&am=${amount}` : ''}`
    window.location.href = upiUrl
  }

  const handleWhatsAppConfirm = async () => {
    setIsSubmitting(true)
    const planName = plan?.name || 'Wellness Program'
    const regData = registrationData || {}
    const message = `Hello Tanu, I have just made a payment of ₹${amount || 'TBD'} for the ${planName} program.\n\nHere is my payment screenshot for verification.`
    const paymentData = {
      name: regData.name || 'Website Visitor',
      email: regData.email || 'Not provided',
      phone: regData.phone || 'Not provided',
      amount: amount ? `₹${amount}` : 'Not specified',
      program: planName,
      paymentMethod: `${activeApp.name} QR Code`,
    }

    // Submit to SheetMonkey (stores + sends email)
    await submitPayment(paymentData)
    // Also open WhatsApp
    sendPaymentNotification(paymentData)
    window.open(`https://wa.me/${WHATSAPP_COUNTRY_CODE}${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank')
    setIsSubmitting(false)
  }

  const whatsappHelpMessage = encodeURIComponent('Hi, I need help with payment for my holistic wellness enrollment.')

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-plum-900/70 backdrop-blur-sm"
          onClick={closeAll}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative z-10 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-sage-400 via-sage-500 to-plum-500 px-6 pt-6 pb-5 rounded-t-3xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <button onClick={backToPlanSelection} className="text-white/80 hover:text-white text-sm font-medium transition-colors">
                  ← Back
                </button>
                <span className="text-white/60">|</span>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <FaShieldAlt className="text-white text-xs" />
                  </div>
                  <span className="text-white/80 text-xs font-medium">100% Secure</span>
                </div>
              </div>
              <button
                onClick={closeAll}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
              >
                <FaTimes />
              </button>
            </div>
            <h2 className="text-xl font-bold text-white">Complete Your Payment</h2>
            {plan && (
              <p className="text-white/80 text-sm mt-1">
                {plan.name} — <span className="font-bold text-white">₹{plan.amount.toLocaleString()}</span>
              </p>
            )}
          </div>

          {/* Body */}
          <div className="bg-white px-6 py-5">

            {/* Plan Badge */}
            {plan && (
              <div className="mb-5 flex items-center justify-between bg-sage-50 rounded-2xl p-4">
                <div>
                  <p className="text-xs text-sage-400 font-medium uppercase tracking-wide">Selected Plan</p>
                  <p className="font-bold text-sage-700">{plan.name}</p>
                  {plan.subtitle && <p className="text-xs text-sage-400 mt-0.5">{plan.subtitle}</p>}
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-sage-600">₹{plan.amount.toLocaleString()}</p>
                  <p className="text-xs text-sage-400">one-time</p>
                </div>
              </div>
            )}

            {/* Section Label */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-sage-400" />
              <span className="text-xs font-semibold text-sage-500 uppercase tracking-wider">Scan with any app</span>
            </div>

            {/* App Tab Buttons */}
            <div className="flex bg-sage-50 rounded-2xl p-1.5 gap-1 mb-5">
              {QR_APPS.map((app) => (
                <button
                  key={app.id}
                  onClick={() => setActiveTab(app.id)}
                  className={`flex-1 py-2.5 px-1 text-xs font-semibold rounded-xl transition-all duration-200 ${
                    activeTab === app.id
                      ? `bg-gradient-to-r ${app.bgColor} text-white shadow-md`
                      : 'text-sage-500 hover:text-sage-700'
                  }`}
                >
                  {app.name}
                </button>
              ))}
            </div>

            {/* QR Code Display */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center mb-5"
            >
              {/* QR Frame */}
              <div className={`relative rounded-2xl border-2 ${activeApp.ringColor} p-3 bg-white shadow-md mb-4`}>
                <div className={`absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br ${activeApp.bgColor} flex items-center justify-center shadow-md`}>
                  <span className="text-white text-[10px] font-bold">{activeApp.name[0]}</span>
                </div>
                <img
                  src={activeApp.qrImage}
                  alt={`${activeApp.name} QR Code`}
                  className="w-48 h-48 object-contain rounded-xl"
                />
              </div>

              {/* App Badge */}
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${activeApp.bgColor} text-white text-sm font-semibold mb-3`}>
                <span>Pay with {activeApp.name}</span>
              </div>

              {/* UPI ID with Copy */}
              <div className="w-full bg-sage-50 rounded-2xl p-3 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] text-sage-400 font-medium uppercase tracking-wide">UPI ID</p>
                  <p className="text-sm font-mono font-semibold text-sage-700 truncate">{activeApp.upi}</p>
                </div>
                <CopyButton text={activeApp.upi} label="Copy" />
              </div>
            </motion.div>

            {/* OR Divider */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex-1 h-px bg-sage-200" />
              <span className="text-xs text-sage-400 font-medium">OR</span>
              <div className="flex-1 h-px bg-sage-200" />
            </div>

            {/* UPI Intent Button */}
            <button
              onClick={handleUPI}
              className="w-full bg-gradient-to-r from-plum-500 to-plum-600 hover:from-plum-600 hover:to-plum-700 text-white py-3.5 rounded-2xl font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 mb-4"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              Open UPI App to Pay
            </button>

            {/* WhatsApp Confirm */}
            <button
              onClick={handleWhatsAppConfirm}
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3.5 rounded-2xl font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 mb-5 disabled:opacity-70"
            >
              {isSubmitting ? (
                <><FaSpinner className="animate-spin" /> Submitting...</>
              ) : (
                <><FaWhatsapp className="text-lg" /> Confirm Payment on WhatsApp</>
              )}
            </button>

            {/* Steps */}
            <div className="bg-sage-50 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <FaShieldAlt className="text-sage-500 text-xs" />
                <span className="text-xs font-semibold text-sage-600">After Payment</span>
              </div>
              <div className="flex items-center gap-3">
                {[
                  { icon: '📱', text: 'Pay via QR' },
                  { icon: '📸', text: 'Screenshot' },
                  { icon: '💬', text: 'Send on WhatsApp' },
                ].map((item, i) => (
                  <div key={i} className="flex-1 text-center">
                    <span className="text-lg">{item.icon}</span>
                    <p className="text-[10px] text-sage-500 mt-1 leading-tight">{item.text}</p>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-sage-400 text-center mt-3">
                Confirmation within 2–4 hours
              </p>
            </div>

            {/* Help */}
            <div className="mt-4 text-center">
              <p className="text-xs text-sage-400">
                Need help?{' '}
                <a href={`https://wa.me/${WHATSAPP_COUNTRY_CODE}${WHATSAPP_NUMBER}?text=${whatsappHelpMessage}`} target="_blank" rel="noreferrer" className="text-sage-600 font-semibold hover:text-sage-700">
                  WhatsApp us
                </a>
                {' '}or{' '}
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-sage-600 font-semibold hover:text-sage-700">
                  Email us
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
