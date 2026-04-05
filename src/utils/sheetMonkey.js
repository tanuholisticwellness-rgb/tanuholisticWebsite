// ============================================
// SHEETMONKEY INTEGRATION
// ============================================
// SheetMonkey URL — replace with your actual SheetMonkey form URL
// Get it from: https://sheetmonkey.io/
// ============================================
const SHEETMONKEY_FORM_URL = 'https://api.sheetmonkey.io/form/eQQuszVwCn2a7PvVoLnYPq'

// ============================================
// SUBMIT TO SHEETMONKEY
// ============================================
export async function submitToSheetMonkey(formData) {
  try {
    const response = await fetch(SHEETMONKEY_FORM_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })

    if (response.ok) {
      return { success: true, message: 'Submitted successfully' }
    } else {
      return { success: false, message: 'Submission failed' }
    }
  } catch (error) {
    console.error('SheetMonkey error:', error)
    return { success: false, message: 'Network error' }
  }
}

// ============================================
// SUBMIT REGISTRATION DATA
// ============================================
export async function submitRegistration(data) {
  const timestamp = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'long',
    timeStyle: 'short'
  })

  const formData = {
    type: 'REGISTRATION',
    submitted_at: timestamp,
    name: data.name || '',
    email: data.email || '',
    phone: data.phone || '',
    program: data.program || '',
    health_message: data.message || 'Not provided',
    status: 'NEW',
  }

  return await submitToSheetMonkey(formData)
}

// ============================================
// SUBMIT PAYMENT CONFIRMATION DATA
// ============================================
export async function submitPayment(data) {
  const timestamp = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'long',
    timeStyle: 'short'
  })

  const formData = {
    type: 'PAYMENT_CONFIRMATION',
    submitted_at: timestamp,
    name: data.name || '',
    email: data.email || '',
    phone: data.phone || '',
    program: data.program || '',
    amount: data.amount || '',
    payment_method: data.paymentMethod || '',
    status: 'PAYMENT_PENDING',
  }

  return await submitToSheetMonkey(formData)
}

// ============================================
// AUTO-SEND EMAIL (fallback via mailto)
// ============================================
export function sendEmailFallback(to, subject, body) {
  const mailtoLink = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  window.open(mailtoLink, '_blank')
}

// ============================================
// FORMAT EMAIL BODY FOR FALLBACK
// ============================================
export function formatRegistrationEmail(data) {
  return `NEW PROGRAM REGISTRATION
========================================
Date: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

PERSONAL DETAILS
----------------------------------------
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}

PROGRAM DETAILS
----------------------------------------
Program: ${data.program}

HEALTH CONCERNS
----------------------------------------
${data.message || 'Not provided'}

========================================
Sent from: Tanu Holistic Wellness Website`
}

export function formatPaymentEmail(data) {
  return `PAYMENT CONFIRMATION
========================================
Date: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

PERSONAL DETAILS
----------------------------------------
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}

PAYMENT DETAILS
----------------------------------------
Program: ${data.program}
Amount: ${data.amount}
Payment Method: ${data.paymentMethod}

========================================
Sent from: Tanu Holistic Wellness Website`
}
