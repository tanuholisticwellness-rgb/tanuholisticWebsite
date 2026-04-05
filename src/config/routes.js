// ============================================
// CENTRALIZED ROUTE CONFIGURATION
// All app routes in one place for easy management
// ============================================

import { lazy } from 'react'

// Lazy loaded components for better performance
const HomePage = lazy(() => import('../pages/HomePage.jsx'))
const Payment = lazy(() => import('../pages/Payment.jsx'))
const NotFound = lazy(() => import('../pages/NotFound.jsx'))

// Placeholder components for future premium content
const Dashboard = lazy(() => import('../components/Dashboard.jsx'))
const Profile = lazy(() => import('../components/Profile.jsx'))

// Route definitions
export const ROUTES = {
  // Main routes
  HOME: {
    path: '/',
    component: HomePage,
    name: 'Home',
    description: 'Main landing page with all sections',
    isPublic: true,
  },

  // Program category routes (for future expansion)
  PROGRAMS: {
    path: '/programs',
    name: 'All Programs',
    description: 'Browse all wellness programs',
    isPublic: true,
    children: {
      PCOD: {
        path: '/programs/pcod',
        name: 'PCOD/PCOS Program',
        description: 'PCOD reversal program',
        isPublic: true,
      },
      THYROID: {
        path: '/programs/thyroid',
        name: 'Thyroid Balance',
        description: 'Thyroid support program',
        isPublic: true,
      },
      FERTILITY: {
        path: '/programs/fertility',
        name: 'Fertility Yoga',
        description: 'Fertility enhancement program',
        isPublic: true,
      },
      PREGNANCY: {
        path: '/programs/pregnancy',
        name: 'Pregnancy Yoga',
        description: 'Pregnancy wellness program',
        isPublic: true,
      },
      PAIN_RELIEF: {
        path: '/programs/pain-relief',
        name: 'Pain Relief',
        description: 'Joint pain and back pain relief',
        isPublic: true,
      },
    }
  },

  // Premium content routes (future expansion)
  DASHBOARD: {
    path: '/dashboard',
    component: Dashboard,
    name: 'Dashboard',
    description: 'Member dashboard area',
    isPublic: false, // Requires authentication
  },
  
  PROFILE: {
    path: '/profile',
    component: Profile,
    name: 'Profile',
    description: 'User profile settings',
    isPublic: false, // Requires authentication
  },

  // Payment page
  PAYMENT: {
    path: '/payment',
    component: Payment,
    name: 'Payment',
    description: 'Secure payment options',
    isPublic: true,
  },

  // Error handling
  NOT_FOUND: {
    path: '*',
    component: NotFound,
    name: '404 Not Found',
    description: 'Page not found error',
    isPublic: true,
  },
}

// Helper functions for route management
export const getRouteByName = (name) => {
  return Object.values(ROUTES).find(route => route.name === name)
}

export const getRouteByPath = (path) => {
  return Object.values(ROUTES).find(route => route.path === path)
}

export const getPublicRoutes = () => {
  return Object.values(ROUTES).filter(route => route.isPublic)
}

export const getProtectedRoutes = () => {
  return Object.values(ROUTES).filter(route => !route.isPublic)
}

export const getProgramRoutes = () => {
  return ROUTES.PROGRAMS.children || {}
}

// Breadcrumb configuration
export const BREADCRUMBS = {
  [ROUTES.HOME.path]: [{ name: 'Home', path: ROUTES.HOME.path }],
}

// Route transition configurations
export const ROUTE_TRANSITIONS = {
  default: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.3 }
  },
  slide: {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -100 },
    transition: { duration: 0.4 }
  },
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.5 }
  }
}

// Navigation structure for menus
export const NAVIGATION_STRUCTURE = {
  main: [
    { name: 'Home', href: '/', type: 'router' },
    { name: 'Programs', href: '#programs', type: 'anchor' },
    { name: 'About', href: '#about', type: 'anchor' },
    { name: 'Results', href: '#transformation', type: 'anchor' },
    { name: 'Testimonials', href: '#testimonials', type: 'anchor' },
  ],
  footer: [
    { name: 'Home', href: '/', type: 'router' },
    { name: 'Programs', href: '#programs', type: 'anchor' },
    { name: 'About', href: '#about', type: 'anchor' },
    { name: 'Results', href: '#transformation', type: 'anchor' },
    { name: 'Testimonials', href: '#testimonials', type: 'anchor' },
    { name: 'Pricing', href: '#pricing', type: 'anchor' },
  ],
  quickActions: [
    { name: 'Book Free Call', action: 'whatsapp', type: 'action' },
    { name: 'Join Program', action: 'registration', type: 'action' },
  ]
}

export default ROUTES
