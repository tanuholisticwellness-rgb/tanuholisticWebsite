import { Routes, Route } from 'react-router-dom'
import { Suspense } from 'react'
import { motion } from 'framer-motion'
import { PaymentProvider } from './context/PaymentContext.jsx'
import { ROUTES } from './config/routes.js'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import RouteTransition from './components/RouteTransition.jsx'
import Breadcrumb from './components/Breadcrumb.jsx'
import RegistrationModal from './components/RegistrationModal.jsx'
import PaymentModal from './components/PaymentModal.jsx'

// Loading component for lazy loading
function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className="w-12 h-12 rounded-full border-4 border-sage-200 border-t-sage-500"
      />
    </div>
  )
}

function App() {
  return (
    <PaymentProvider>
      <div className="min-h-screen">
        <Breadcrumb />
        <RegistrationModal />
        <PaymentModal />
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            {/* Public routes */}
            <Route
              path={ROUTES.HOME.path}
              element={
                <RouteTransition>
                  <ROUTES.HOME.component />
                </RouteTransition>
              }
            />

            {/* Protected routes (for future premium content) */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute isAuthenticated={false}>
                  <RouteTransition transition="fade">
                    <Suspense fallback={<LoadingSpinner />}>
                      {ROUTES.DASHBOARD.component ? <ROUTES.DASHBOARD.component /> : <div>Dashboard coming soon...</div>}
                    </Suspense>
                  </RouteTransition>
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute isAuthenticated={false}>
                  <RouteTransition transition="fade">
                    <Suspense fallback={<LoadingSpinner />}>
                      {ROUTES.PROFILE.component ? <ROUTES.PROFILE.component /> : <div>Profile coming soon...</div>}
                    </Suspense>
                  </RouteTransition>
                </ProtectedRoute>
              }
            />

            {/* Program category routes (nested routing) */}
            <Route path="/programs">
              <Route index element={<RouteTransition><div>Programs listing page</div></RouteTransition>} />
              <Route path="pcod" element={<RouteTransition><div>PCOD Program page</div></RouteTransition>} />
              <Route path="thyroid" element={<RouteTransition><div>Thyroid Program page</div></RouteTransition>} />
              <Route path="fertility" element={<RouteTransition><div>Fertility Program page</div></RouteTransition>} />
              <Route path="pregnancy" element={<RouteTransition><div>Pregnancy Program page</div></RouteTransition>} />
              <Route path="pain-relief" element={<RouteTransition><div>Pain Relief Program page</div></RouteTransition>} />
            </Route>

            {/* 404 Not Found */}
            <Route
              path={ROUTES.NOT_FOUND.path}
              element={
                <RouteTransition transition="fade">
                  <ROUTES.NOT_FOUND.component />
                </RouteTransition>
              }
            />
          </Routes>
        </Suspense>
      </div>
    </PaymentProvider>
  )
}

export default App
