import { Link, useLocation } from 'react-router-dom'
import { FaHome, FaChevronRight } from 'react-icons/fa'
import { BREADCRUMBS } from '../config/routes.js'
import { motion } from 'framer-motion'

export default function Breadcrumb() {
  const location = useLocation()
  
  // Get breadcrumbs for current path
  const getBreadcrumbs = () => {
    // Handle hash anchors (they should not show breadcrumbs)
    if (location.pathname === '/' && location.hash) {
      return []
    }
    
    // Check if we have predefined breadcrumbs
    const fullPath = location.pathname + (location.hash || '')
    if (BREADCRUMBS[location.pathname]) {
      return BREADCRUMBS[location.pathname]
    }
    
    // Generate dynamic breadcrumbs for other routes
    const pathSegments = location.pathname.split('/').filter(Boolean)
    const breadcrumbs = [{ name: 'Home', path: '/' }]
    
    let currentPath = ''
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`
      const name = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ')
      breadcrumbs.push({
        name,
        path: currentPath,
        isLast: index === pathSegments.length - 1
      })
    })
    
    return breadcrumbs
  }

  const breadcrumbs = getBreadcrumbs()

  // Don't show breadcrumbs on home page without hash
  if (breadcrumbs.length <= 1) {
    return null
  }

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white border-b border-sage-100 py-3"
    >
      <div className="container-custom">
        <ol className="flex items-center gap-2 text-sm text-sage-600">
          {breadcrumbs.map((crumb, index) => (
            <li key={crumb.path} className="flex items-center gap-2">
              {index === 0 && <FaHome className="text-xs" />}
              
              {crumb.isLast ? (
                <span className="text-sage-800 font-medium">{crumb.name}</span>
              ) : (
                <Link
                  to={crumb.path}
                  className="hover:text-sage-400 transition-colors duration-200"
                >
                  {crumb.name}
                </Link>
              )}
              
              {!crumb.isLast && (
                <FaChevronRight className="text-xs text-sage-400" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </motion.nav>
  )
}
