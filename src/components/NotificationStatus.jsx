import { motion } from 'framer-motion'
import { FaWhatsapp, FaEnvelope, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa'

export default function NotificationStatus({ results, show = false }) {
  if (!show) return null

  const getStatusIcon = () => {
    if (results.success) {
      return <FaCheckCircle className="text-green-500 text-xl" />
    } else {
      return <FaExclamationTriangle className="text-red-500 text-xl" />
    }
  }

  const getStatusMessage = () => {
    const messages = []
    
    if (results.whatsapp) {
      messages.push('✅ WhatsApp message sent successfully')
    }
    
    if (results.email) {
      messages.push('✅ Email opened successfully')
    }
    
    if (!results.whatsapp && !results.email) {
      messages.push('❌ Failed to send notifications')
    }
    
    return messages.join('\n')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-white rounded-2xl border border-sage-200 p-4 shadow-soft mb-4"
    >
      <div className="flex items-start gap-3">
        {getStatusIcon()}
        <div className="flex-1">
          <h4 className="font-semibold text-sage-800 mb-2">
            {results.success ? 'Notification Sent' : 'Notification Failed'}
          </h4>
          <div className="text-sm text-sage-600 whitespace-pre-line">
            {getStatusMessage()}
          </div>
          <div className="mt-3 pt-3 border-t border-sage-100">
            <p className="text-xs text-sage-500">
              Admin has been notified via both WhatsApp and Email channels.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
