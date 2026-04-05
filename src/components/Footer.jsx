import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaYoutube, FaWhatsapp, FaHeart, FaEnvelope, FaPhone } from 'react-icons/fa'
import { openWhatsApp, openEmail, openPhone, SOCIAL_LINKS } from '../config/constants.js'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-sage-800 text-white">
      <div className="container-custom pt-14">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-6">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/Logo/test-logo.png"
                alt="Tanu Holistic Wellness - Yoga for Women's Hormonal Health, PCOD, Thyroid & Pregnancy"
                className="h-12 w-auto object-contain bg-white/80 rounded-full p-1"
                width="48"
                height="48"
                loading="lazy"
              />
              <div>
                <p className="font-bold text-lg heading-display">
                  <span className="text-sage-300">Tanu</span>{' '}
                  <span className="text-white">Holistic Wellness</span>
                </p>
                <p className="text-xs text-white/60">Balancing Hormones. Healing Naturally.</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              PCOS/PCOD, Fertility (Pre & Post natal) Back pain and Joint pains - Drug free, 100% natural and holistic approaches.
            </p>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider text-white/60 mb-5">
                Contact Us
              </h4>
              <ul className="space-y-4">
                <li>
                  <button
                    onClick={() => openEmail()}
                    className="flex items-start gap-3 text-white/80 hover:text-white transition-colors text-sm group"
                  >
                    <FaEnvelope className="mt-0.5 shrink-0" />
                    <span>tanuholisticwellness@gmail.com</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => openPhone()}
                    className="flex items-start gap-3 text-white/80 hover:text-white transition-colors text-sm group"
                  >
                    <FaPhone className="mt-0.5 shrink-0" />
                    <span>+91 97794 77536</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-4">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>
              <button
                onClick={() => openWhatsApp()}
                className="w-10 h-10 rounded-full bg-[#25D366]/20 flex items-center justify-center hover:bg-[#25D366]/30 transition-colors text-[#25D366]"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-white/60">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '/' },
                { name: 'Programs', href: '#programs' },
                { name: 'About', href: '#about' },
                { name: 'Results', href: '#transformation' },
                { name: 'Testimonials', href: '#testimonials' },
                { name: 'Pricing', href: '#pricing' },
              ].map((link) => (
                <li key={link.name}>
                  {link.href.startsWith('#') ? (
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        const element = document.getElementById(link.href.replace('#', ''))
                        element?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      className="text-white/80 hover:text-white transition-colors text-sm inline-flex items-center gap-1 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-white/50 group-hover:bg-white transition-all" />
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-white/80 hover:text-white transition-colors text-sm inline-flex items-center gap-1 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-white/50 group-hover:bg-white transition-all" />
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-6 border-t border-white/10">
          <p className="text-sm text-white/60">
            © {currentYear} Tanu Holistic Wellness. All rights reserved.
          </p>
          <p className="text-xs text-white/40 p-2">
            Made with <FaHeart className="inline text-coral-300 text-[10px]" /> for women's wellness
          </p>
        </div>
      </div>
    </footer>
  )
}
