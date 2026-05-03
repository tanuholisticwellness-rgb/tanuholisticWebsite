import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'
import { openWhatsApp } from '../config/constants.js'
import Picture from './Picture.jsx'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      setScrolled(currentScrollY > 20)

      // Don't hide header if menu is open
      if (isOpen) {
        setHidden(false)
        setLastScrollY(currentScrollY)
        return
      }

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHidden(true)
      } else {
        setHidden(false)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY, isOpen])

  // Lock/unlock body scroll when mobile menu opens/closes
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Programs', href: '#programs' },
    { name: 'About', href: '#about' },
    { name: 'Results', href: '#testimonials' },
    { name: 'Pricing', href: '#pricing' },
  ]

  const handleNavClick = (e, href) => {
    // If it's a route path (not a hash anchor), let the router handle it
    if (!href.startsWith('#')) {
      setIsOpen(false)
      return
    }

    e.preventDefault()
    // Close mobile menu first
    setIsOpen(false)
    // Scroll after menu closes
    setTimeout(() => {
      const id = href.replace('#', '')
      const element = document.getElementById(id)
      if (element) {
        const headerOffset = window.innerWidth < 640 ? 140 : 120
        const elementPosition = element.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
      }
    }, 150)
  }

  return (
    <header
      className={`w-full transition-all duration-300 ${
        hidden
          ? '-translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      } ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft py-3'
          : 'bg-white/80 backdrop-blur-sm py-3'
      }`}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
          >
            <Picture
              src="/Logo/test-logo.png"
              alt="Tanu Holistic Wellness Logo - Yoga for Women's Hormonal Health, PCOD, Thyroid & Pregnancy"
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              width="48"
              height="48"
              loading="eager"
            />
            <div>
                <p className="font-bold text-lg heading-display">
                  <span className="text-sage-300">Tanu</span>{' '}
                  <span>Holistic Wellness</span>
                </p>
                <p className="text-xs">Balancing Hormones. Healing Naturally.</p>
              </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative text-sage-700 hover:text-sage-400 transition-colors duration-200 font-medium text-sm tracking-wide group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-sage-300 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => openWhatsApp('consultation')}
              className="btn btn-primary text-sm"
            >
              Book Free Call
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 rounded-full bg-white shadow-soft flex items-center justify-center text-sage-700 hover:bg-coral-light hover:text-sage-500 transition-all duration-200"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-white backdrop-blur-md border-t border-sage-100 mt-3"
          >
            <div className="container-custom py-6">
              <div className="flex flex-col space-y-4">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="text-sage-700 hover:text-sage-400 transition-colors duration-200 font-medium text-lg"
                  >
                    {link.name}
                  </motion.a>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="py-4 border-t border-sage-100"
                >
                  <button
                    onClick={() => {
                      setIsOpen(false)
                      openWhatsApp('consultation')
                    }}
                    className="btn btn-primary w-full"
                  >
                    Book Free Call
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
