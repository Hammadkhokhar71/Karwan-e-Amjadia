import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiGlobe, FiChevronDown } from 'react-icons/fi'
import { useLanguage } from '../context/LanguageContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const [packagesMenuOpen, setPackagesMenuOpen] = useState(false)
  const [mobilePackagesOpen, setMobilePackagesOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: t('home'), path: '/' },
    { name: t('gallery'), path: '/gallery' },
    { name: t('aboutUs'), path: '/about' },
    { name: t('contact'), path: '/contact' },
  ]

  const packageLinks = [
    { name: t('hajjPackages'), path: '/hajj-packages' },
    { name: t('umrahPackages'), path: '/umrah-packages' },
  ]

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'ur', label: 'اردو' },
    { code: 'ar', label: 'العربية' },
  ]

  const handleLanguageChange = (code) => {
    setLanguage(code)
    setLangMenuOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-2' : 'bg-white/90 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/images/logo.png"
            alt="Karwan-e-Amjadia Logo"
            className="w-14 h-14 object-contain"
          />
          <div className="leading-tight">
            <h1 className="text-green-800 font-bold text-lg sm:text-xl">
              Karwan-e-Amjadia
            </h1>
            <p className="text-yellow-600 text-xs font-medium tracking-wide">
              {t('tagline')}
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-7">
          <Link
            to="/"
            className="text-gray-700 font-medium hover:text-green-700 relative group transition-colors"
          >
            {t('home')}
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-500 group-hover:w-full transition-all duration-300"></span>
          </Link>

          {/* Packages Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setPackagesMenuOpen(true)}
            onMouseLeave={() => setPackagesMenuOpen(false)}
          >
            <button className="flex items-center gap-1 text-gray-700 font-medium hover:text-green-700 transition-colors">
              {t('packagesMenu')}
              <FiChevronDown className={`text-sm transition-transform ${packagesMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {packagesMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 top-full pt-3 w-52"
                >
                  <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                    {packageLinks.map((link) => (
                      <Link
                        key={link.name}
                        to={link.path}
                        className="block px-5 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors border-b border-gray-50 last:border-b-0"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/gallery"
            className="text-gray-700 font-medium hover:text-green-700 relative group transition-colors"
          >
            {t('gallery')}
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-500 group-hover:w-full transition-all duration-300"></span>
          </Link>

          <Link
            to="/about"
            className="text-gray-700 font-medium hover:text-green-700 relative group transition-colors"
          >
            {t('aboutUs')}
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-500 group-hover:w-full transition-all duration-300"></span>
          </Link>

          <Link
            to="/contact"
            className="text-gray-700 font-medium hover:text-green-700 relative group transition-colors"
          >
            {t('contact')}
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-500 group-hover:w-full transition-all duration-300"></span>
          </Link>

          {/* Language Switcher - Desktop */}
          <div className="relative">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-1.5 text-gray-700 font-medium hover:text-green-700 transition-colors border border-gray-200 px-3 py-1.5 rounded-full"
            >
              <FiGlobe className="text-green-700" />
              {languages.find((l) => l.code === language)?.label}
              <FiChevronDown className={`text-sm transition-transform ${langMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-green-50 transition-colors ${
                        language === lang.code ? 'text-green-700 font-semibold bg-green-50' : 'text-gray-700'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/contact"
            className="bg-green-700 hover:bg-green-800 text-white px-5 py-2 rounded-full font-medium shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            {t('bookNow')}
          </Link>
        </div>

        {/* Mobile Right Side: Language + Hamburger */}
        <div className="flex items-center gap-3 lg:hidden">
          <div className="relative">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-1 text-green-800 border border-gray-200 px-2.5 py-1.5 rounded-full text-sm"
            >
              <FiGlobe />
              {language.toUpperCase()}
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-32 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-green-50 transition-colors ${
                        language === lang.code ? 'text-green-700 font-semibold bg-green-50' : 'text-gray-700'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            className="text-green-800 text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:hidden bg-white shadow-lg px-6 py-4 flex flex-col gap-1"
        >
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="text-gray-700 font-medium hover:text-green-700 border-b border-gray-100 py-3"
          >
            {t('home')}
          </Link>

          {/* Mobile Packages Dropdown */}
          <div className="border-b border-gray-100">
            <button
              onClick={() => setMobilePackagesOpen(!mobilePackagesOpen)}
              className="w-full flex items-center justify-between text-gray-700 font-medium hover:text-green-700 py-3"
            >
              {t('packagesMenu')}
              <FiChevronDown className={`text-sm transition-transform ${mobilePackagesOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobilePackagesOpen && (
              <div className="pb-2 pl-4 flex flex-col gap-1">
                {packageLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="text-gray-600 text-sm hover:text-green-700 py-2"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/gallery"
            onClick={() => setIsOpen(false)}
            className="text-gray-700 font-medium hover:text-green-700 border-b border-gray-100 py-3"
          >
            {t('gallery')}
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="text-gray-700 font-medium hover:text-green-700 border-b border-gray-100 py-3"
          >
            {t('aboutUs')}
          </Link>
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="text-gray-700 font-medium hover:text-green-700 border-b border-gray-100 py-3"
          >
            {t('contact')}
          </Link>

          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="bg-green-700 text-white text-center px-5 py-2.5 rounded-full font-medium mt-3"
          >
            {t('bookNow')}
          </Link>
        </motion.div>
      )}
    </motion.nav>
  )
}

export default Navbar