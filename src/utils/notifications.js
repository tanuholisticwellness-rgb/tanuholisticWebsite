// ============================================
// NOTIFICATION SYSTEM - WhatsApp + Email
// Sends form data and payment info to both channels
// ============================================

import { SITE_CONFIG, WHATSAPP_COUNTRY_CODE, WHATSAPP_NUMBER } from '../config/constants.js'

// Email configuration (using mailto links)
const EMAIL_CONFIG = {
  to: SITE_CONFIG.email,
  subject: 'New Yoga Program Inquiry',
}

// Utility to format form data for messages
const formatFormData = (data, type = 'inquiry') => {
  const timestamp = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short'
  })

  switch (type) {
    case 'registration':
      return `🧘‍♀️ NEW PROGRAM REGISTRATION 🧘‍♀️\n\n` +
        `📅 Date: ${timestamp}\n` +
        `👤 Name: ${data.name}\n` +
        `📧 Email: ${data.email}\n` +
        `📱 Phone: ${data.phone}\n` +
        `🎯 Program: ${data.program}\n` +
        `💬 Message: ${data.message || 'No message provided'}\n\n` +
        `🌐 Source: Tanu Holistic Wellness Website`

    case 'contact':
      return `📞 NEW CONTACT INQUIRY 📞\n\n` +
        `📅 Date: ${timestamp}\n` +
        `👤 Name: ${data.name}\n` +
        `📧 Email: ${data.email}\n` +
        `📱 Phone: ${data.phone}\n` +
        `🎯 Program: ${data.program}\n` +
        `💬 Message: ${data.message}\n\n` +
        `🌐 Source: Tanu Holistic Wellness Website`

    case 'payment':
      return `💳 NEW PAYMENT CONFIRMATION 💳\n\n` +
        `📅 Date: ${timestamp}\n` +
        `👤 Name: ${data.name}\n` +
        `📧 Email: ${data.email}\n` +
        `📱 Phone: ${data.phone}\n` +
        `💰 Amount: ${data.amount}\n` +
        `🎯 Program: ${data.program}\n` +
        `💳 Payment Method: ${data.paymentMethod}\n\n` +
        `🌐 Source: Tanu Holistic Wellness Website`

    case 'lead_magnet':
      return `🎁 NEW LEAD MAGNET DOWNLOAD 🎁\n\n` +
        `📅 Date: ${timestamp}\n` +
        `👤 Name: ${data.name}\n` +
        `📧 Email: ${data.email}\n` +
        `📱 Phone: ${data.phone || 'Not provided'}\n` +
        `📦 Resource: ${data.resource}\n\n` +
        `🌐 Source: Tanu Holistic Wellness Website`

    default:
      return `📝 NEW FORM SUBMISSION 📝\n\n` +
        `📅 Date: ${timestamp}\n` +
        `👤 Name: ${data.name}\n` +
        `📧 Email: ${data.email}\n` +
        `📱 Phone: ${data.phone}\n` +
        `💬 Message: ${data.message}\n\n` +
        `🌐 Source: Tanu Holistic Wellness Website`
  }
}

// Send to WhatsApp
const sendToWhatsApp = (message) => {
  try {
    const url = `https://wa.me/${WHATSAPP_COUNTRY_CODE}${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
    return true
  } catch (error) {
    console.error('WhatsApp error:', error)
    return false
  }
}

// Send to Email (using mailto link)
const sendToEmail = (subject, message) => {
  try {
    const emailBody = encodeURIComponent(message)
    const url = `mailto:${EMAIL_CONFIG.to}?subject=${encodeURIComponent(subject)}&body=${emailBody}`
    window.open(url, '_blank')
    return true
  } catch (error) {
    console.error('Email error:', error)
    return false
  }
}

// Main notification function - sends to both WhatsApp and Email
export const sendNotification = (data, type = 'inquiry') => {
  const formattedMessage = formatFormData(data, type)
  
  // Prepare subject for email
  const emailSubject = {
    registration: 'New Program Registration',
    contact: 'New Contact Inquiry',
    payment: 'Payment Confirmation',
    lead_magnet: 'New Lead Magnet Download'
  }[type] || 'New Form Submission'

  // Send to both channels
  const whatsappSent = sendToWhatsApp(formattedMessage)
  const emailSent = sendToEmail(emailSubject, formattedMessage)

  return {
    whatsapp: whatsappSent,
    email: emailSent,
    success: whatsappSent || emailSent
  }
}

// Specialized notification functions
export const sendRegistrationNotification = (formData) => {
  return sendNotification(formData, 'registration')
}

export const sendContactNotification = (formData) => {
  return sendNotification(formData, 'contact')
}

export const sendPaymentNotification = (paymentData) => {
  return sendNotification(paymentData, 'payment')
}

export const sendLeadMagnetNotification = (leadData) => {
  return sendNotification(leadData, 'lead_magnet')
}

// Utility to create notification summary for UI
export const createNotificationSummary = (results) => {
  const messages = []
  
  if (results.whatsapp) {
    messages.push('✅ WhatsApp message sent')
  }
  
  if (results.email) {
    messages.push('✅ Email opened')
  }
  
  if (!results.whatsapp && !results.email) {
    messages.push('❌ Failed to send notifications')
  }
  
  return messages.join('\n')
}

export default {
  sendNotification,
  sendRegistrationNotification,
  sendContactNotification,
  sendPaymentNotification,
  sendLeadMagnetNotification,
  createNotificationSummary
}
