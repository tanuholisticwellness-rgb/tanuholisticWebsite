import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaWhatsapp, FaShieldAlt, FaCheck, FaCopy } from 'react-icons/fa'
import { SITE_CONFIG, WHATSAPP_NUMBER, WHATSAPP_COUNTRY_CODE } from '../config/constants.js'

// ============================================================
// ⚠️  EDIT THESE VALUES
// ============================================================
const PAYMENT_CONFIG = {
  upiId: 'kumaritamnna9099@okhdfcbank',
  upiName: 'ITANNA INDIA',
}

// ============================================================
// QR CODE APPS — 4 QR codes from /Payment/ folder
// ============================================================
const QR_APPS = [
  { id: 'phonepe', name: 'PhonePe', qrImage: '/Payment/1.png', upi: 'kumaritamnna9099@okhdfcbank' },
  { id: 'gpay', name: 'Google Pay', qrImage: '/Payment/2.png', upi: 'kumaritamnna9099@okhdfcbank' },
  { id: 'paytm', name: 'Paytm', qrImage: '/Payment/3.png', upi: 'kumaritamnna9099@okhdfcbank' },
  { id: 'bhim', name: 'BHIM UPI', qrImage: '/Payment/4.png', upi: 'kumaritamnna9099@okhdfcbank' },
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
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sage-100 hover:bg-sage-200 text-sage-600 text-xs font-medium transition-all duration-200 active:scale-95"
    >
      {copied ? <FaCheck className="text-green-500" /> : <FaCopy />}
      {copied ? 'Copied!' : label || 'Copy'}
    </button>
  )
}

// ============================================================
// QR CODE SECTION
// ============================================================
function QRCodeSection() {
  const [activeTab, setActiveTab] = useState('phonepe')
  const activeApp = QR_APPS.find(a => a.id === activeTab)

  return (
    <div className="bg-white rounded-3xl border border-sage-200 overflow-hidden shadow-soft">
      {/* Header */}
      <div className="bg-gradient-to-r from-sage-400 via-sage-500 to-sage-600 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <span className="text-white font-bold text-sm">QR</span>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">Scan & Pay</h3>
            <p className="text-white/80 text-xs">Choose your UPI app to scan</p>
          </div>
        </div>
      </div>

      {/* App Tabs */}
      <div className="flex border-b border-sage-100 overflow-x-auto">
        {QR_APPS.map((app) => (
          <button
            key={app.id}
            onClick={() => setActiveTab(app.id)}
            className={`flex-1 min-w-[80px] py-3.5 px-2 text-center text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
              activeTab === app.id
                ? 'bg-white text-sage-600 border-b-2 border-sage-500 -mb-px'
                : 'text-sage-400 hover:text-sage-600 hover:bg-sage-50'
            }`}
          >
            {app.name}
          </button>
        ))}
      </div>

      {/* QR Display */}
      <div className="p-6">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="flex flex-col items-center"
        >
          {/* QR Frame */}
          <div className="relative rounded-2xl border-2 border-sage-200 p-3 bg-white shadow-md mb-4">
            <img
              src={activeApp.qrImage}
              alt={`${activeApp.name} QR Code`}
              className="w-40 sm:w-48 md:w-52 h-40 sm:h-48 md:h-52 object-contain rounded-xl"
            />
          </div>

          {/* App Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sage-100 text-sage-700 text-sm font-semibold mb-4">
            <span>Pay with {activeApp.name}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-sage-400" />
            <span className="text-sage-400 text-xs font-normal">Instant</span>
          </div>

          {/* UPI ID */}
          <div className="w-full max-w-xs bg-sage-50 rounded-2xl p-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] text-sage-400 font-medium uppercase tracking-wide">UPI ID</p>
              <p className="text-sm font-mono font-semibold text-sage-700 truncate">{activeApp.upi}</p>
            </div>
            <CopyButton text={activeApp.upi} label="Copy" />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

// ============================================================
// UPI INTENT BUTTON
// ============================================================
function UPIIntentButton() {
  const { upiId, upiName } = PAYMENT_CONFIG
  const upiUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(upiName)}&cu=INR`

  const handleUPI = () => {
    window.location.href = upiUrl
  }

  return (
    <div className="bg-white rounded-3xl border border-sage-200 overflow-hidden shadow-soft">
      <div className="bg-gradient-to-r from-plum-400 via-plum-500 to-plum-600 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <span className="text-white font-bold text-sm">UPI</span>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">Pay via UPI App</h3>
            <p className="text-white/80 text-xs">Opens in your UPI app directly</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <p className="text-sm text-sage-500 mb-4 text-center">
          Tap below to open Google Pay, PhonePe, Paytm or any UPI app.
        </p>

        <button
          onClick={handleUPI}
          className="w-full bg-gradient-to-r from-plum-500 to-plum-600 hover:from-plum-600 hover:to-plum-700 text-white py-4 rounded-2xl font-bold text-base shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95"
        >
          Open UPI App to Pay
        </button>

        <p className="text-xs text-center text-sage-400 mt-3">
          UPI ID: <span className="font-mono font-medium text-sage-600">{upiId}</span>
        </p>
      </div>
    </div>
  )
}

// ============================================================
// SUCCESS INSTRUCTIONS
// ============================================================
function SuccessInstructions() {
  return (
    <div className="mt-8 rounded-3xl bg-gradient-to-br from-sage-50 to-sage-100 border border-sage-200 p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-full bg-sage-200 flex items-center justify-center">
          <FaShieldAlt className="text-sage-600 text-sm" />
        </div>
        <div>
          <h4 className="font-bold text-sage-700">What Happens After Payment?</h4>
          <p className="text-xs text-sage-400">3 simple steps to confirm your enrollment</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { step: '1', title: 'Make Payment', desc: 'Use QR or UPI above', icon: '📱' },
          { step: '2', title: 'Take Screenshot', desc: 'Screenshot confirmation', icon: '📸' },
          { step: '3', title: 'Send on WhatsApp', desc: 'Confirm with screenshot', icon: '💬' },
        ].map((item) => (
          <div key={item.step} className="bg-white rounded-2xl p-3 sm:p-4 text-center shadow-sm">
            <span className="text-2xl mb-2 block">{item.icon}</span>
            <div className="w-6 h-6 rounded-full bg-sage-300 text-white flex items-center justify-center text-xs font-bold mx-auto mb-2">{item.step}</div>
            <p className="text-xs font-semibold text-sage-700">{item.title}</p>
            <p className="text-[10px] text-sage-400 mt-0.5">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-white rounded-2xl">
        <p className="text-xs text-sage-500 text-center">
          <span className="font-semibold text-sage-700">Important:</span> Send payment screenshot on WhatsApp to confirm your enrollment. You will receive confirmation within 2–4 hours.
        </p>
      </div>
    </div>
  )
}

// ============================================================
// MAIN PAYMENT PAGE
// ============================================================
export default function Payment() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_COUNTRY_CODE}${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Tanu, I have just made a payment. Here is my payment screenshot.')}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="h-24" />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-sage-400 via-sage-500 to-plum-500 py-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div className="container-custom relative">
          <div className="text-center max-w-xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 text-white text-xs font-semibold mb-4 backdrop-blur-sm">
              <FaShieldAlt className="text-white/80" />
              100% Secure & Free
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
              Complete Your Payment
            </h1>
            <p className="text-white/90 text-base">
              Scan any QR code or open your UPI app — no card needed, no account required.
            </p>
          </div>
        </div>
      </section>

      {/* Payment Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">

            {/* Left: QR Codes */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-sage-400" />
                <span className="text-xs font-semibold text-sage-500 uppercase tracking-wider">Scan & Pay</span>
              </div>
              <QRCodeSection />
            </div>

            {/* Right: UPI + WhatsApp */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-plum-400" />
                <span className="text-xs font-semibold text-plum-400 uppercase tracking-wider">Pay via App</span>
              </div>
              <UPIIntentButton />

              {/* WhatsApp Confirm */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-3xl border border-green-200 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                    <FaWhatsapp className="text-white text-lg" />
                  </div>
                  <div>
                    <h4 className="font-bold text-green-700">Confirm Your Payment</h4>
                    <p className="text-xs text-green-500">Send screenshot on WhatsApp</p>
                  </div>
                </div>
                <p className="text-xs text-green-600 mb-4 leading-relaxed">
                  After making payment, tap the button below to send your screenshot directly on WhatsApp for instant verification.
                </p>
                <button
                  onClick={handleWhatsApp}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-4 rounded-2xl font-bold text-base shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 flex items-center justify-center gap-2"
                >
                  <FaWhatsapp className="text-xl" />
                  Confirm Payment on WhatsApp
                </button>
              </div>
            </div>
          </div>

          {/* Success Instructions */}
          <div className="max-w-5xl mx-auto">
            <SuccessInstructions />
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section className="pb-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center bg-white rounded-3xl p-4 sm:p-6 lg:p-8 shadow-card border border-sand/50">
            <h3 className="text-xl font-bold text-plum-700 mb-2">Need Help with Payment?</h3>
            <p className="text-sm text-text-muted mb-5">
              If you face any issues, reach out directly — we're happy to help.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href={`mailto:${SITE_CONFIG.email}`} className="btn btn-secondary text-sm">
                Email Us
              </a>
              <button
                onClick={handleWhatsApp}
                className="btn btn-whatsapp text-sm"
              >
                <FaWhatsapp />
                WhatsApp Us
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="h-16" />
    </div>
  )
}
