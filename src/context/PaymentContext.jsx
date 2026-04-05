import { createContext, useContext, useState } from 'react'

// ============================================================
// PAYMENT PLANS - Hidden from public, set prices here
// ============================================================
export const PAYMENT_PLANS = [
  { id: 'basic', name: 'BASIC', amount: 1499, subtitle: 'Your Yog Journey Starts Here' },
  { id: 'pro', name: 'PRO', amount: 1999, subtitle: 'Shape Your Results with Yog' },
  { id: 'premium', name: 'PREMIUM', amount: 2499, subtitle: 'Complete Lifestyle Transformation' },
]

// ============================================================
// MAP wellness programs to payment plans
// ============================================================
export const PROGRAM_TO_PLAN = {
  pcod: 'basic',
  thyroid: 'basic',
  hormonal: 'basic',
  fertility: 'basic',
  pregnancy: 'pro',
  postpartum: 'pro',
  arthritis: 'premium',
  cervical: 'premium',
  sciatica: 'premium',
  face: 'premium',
}

const PaymentContext = createContext()

export function PaymentProvider({ children }) {
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false) // controls visibility
  const [preselectedPlan, setPreselectedPlan] = useState(null) // holds the plan ID
  const [showPayment, setShowPayment] = useState(false)
  const [registrationData, setRegistrationData] = useState(null)
  const [comingFromPayment, setComingFromPayment] = useState(false)

  const openRegistration = (programId = null) => {
    // Map wellness program ID to payment plan ID, or null for no preselection
    const mappedPlan = programId ? (PROGRAM_TO_PLAN[programId] || 'basic') : null
    setPreselectedPlan(mappedPlan)
    setIsModalOpen(true)
    setShowPayment(false)
    setComingFromPayment(false)
  }

  const proceedToPayment = (plan) => {
    setSelectedPlan(plan)
    setIsModalOpen(false)
    setShowPayment(true)
    setComingFromPayment(false)
  }

  const backToRegistration = () => {
    setShowPayment(false)
    setIsModalOpen(true)
    setPreselectedPlan(null)
    setComingFromPayment(false)
  }

  const backToPlanSelection = () => {
    setShowPayment(false)
    setIsModalOpen(true)
    setComingFromPayment(true)
    // Keep preselectedPlan and registrationData to maintain Step 2 state
  }

  const closeAll = () => {
    setIsModalOpen(false)
    setShowPayment(false)
    setPreselectedPlan(null)
  }

  return (
    <PaymentContext.Provider value={{
      selectedPlan,
      isModalOpen,
      preselectedPlan,
      showPayment,
      registrationData,
      comingFromPayment,
      setRegistrationData,
      openRegistration,
      proceedToPayment,
      backToRegistration,
      backToPlanSelection,
      closeAll,
      PAYMENT_PLANS,
    }}>
      {children}
    </PaymentContext.Provider>
  )
}

export function usePayment() {
  const context = useContext(PaymentContext)
  if (!context) throw new Error('usePayment must be used within PaymentProvider')
  return context
}
