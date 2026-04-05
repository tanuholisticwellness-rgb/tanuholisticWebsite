import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { openWhatsApp } from '../config/constants.js'

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Floating WhatsApp Button - Desktop */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
        className="fixed bottom-6 right-6 z-40 hidden lg:block"
      >
        <button
          onClick={() => openWhatsApp()}
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
          className="relative bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full p-4 shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_8px_30px_rgba(37,211,102,0.5)] transition-all duration-300 hover:scale-105 flex items-center gap-3 group"
        >
          <FaWhatsapp className="text-3xl" />

          <AnimatePresence>
            {isOpen && (
              <motion.span
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 'auto', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden whitespace-nowrap font-semibold text-sm pr-2"
              >
                Chat with us
              </motion.span>
            )}
          </AnimatePresence>

          {/* Pulse ring */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        </button>

        {/* Tooltip */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-full right-0 mb-3 bg-white rounded-xl shadow-xl p-4 min-w-[220px]"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0">
                  <FaWhatsapp className="text-white text-lg" />
                </div>
                <div>
                  <p className="font-bold text-text-heading mb-1">Need Help?</p>
                  <p className="text-sm text-text-body">Chat with us for instant support!</p>
                </div>
              </div>
              {/* Arrow */}
              <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white transform rotate-45" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}
