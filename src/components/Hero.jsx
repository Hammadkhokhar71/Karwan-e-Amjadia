import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiPhoneCall, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { FaMoon, FaStar } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'

const Hero = () => {
  const { t } = useLanguage()
  const [current, setCurrent] = useState(0)

  const slides = [
    '/images/slider1.jpg',
    '/images/slider2.jpg',
    '/images/slider3.jpg',
  ]

  // Auto slide change every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [slides.length])

  const goToSlide = (index) => setCurrent(index)
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      
      {/* Background Image Slider */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${slides[current]}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
        </motion.div> 
      </AnimatePresence>

      {/* Slider Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white transition-all duration-300"
      >
        <FiChevronLeft className="text-xl" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white transition-all duration-300"
      >
        <FiChevronRight className="text-xl" />
      </button>

      {/* Slider Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              current === index ? 'w-8 bg-yellow-400' : 'w-2.5 bg-white/50 hover:bg-white/80'
            }`}
          ></button>
        ))}
      </div>

     {/* Floating decorative circles */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-24 left-10 w-24 h-24 rounded-full bg-yellow-500/20 blur-2xl"
      ></motion.div>
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-24 right-10 w-32 h-32 rounded-full bg-green-500/20 blur-2xl"
      ></motion.div>

      {/* Floating Crescent Moon */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-32 right-[12%] text-yellow-400/40 text-5xl sm:text-6xl z-[1]"
      >
        <FaMoon />
      </motion.div>

      {/* Floating Stars */}
      <motion.div
        animate={{ y: [0, -12, 0], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[18%] left-[20%] text-yellow-300/60 text-lg z-[1]"
      >
        <FaStar />
      </motion.div>
      <motion.div
        animate={{ y: [0, 15, 0], opacity: [0.2, 0.7, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-[40%] right-[22%] text-yellow-300/50 text-sm z-[1]"
      >
        <FaStar />
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0], opacity: [0.3, 0.9, 0.3] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute bottom-[35%] left-[15%] text-yellow-300/60 text-base z-[1]"
      >
        <FaStar />
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0], opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute top-[55%] right-[8%] text-yellow-300/50 text-xl z-[1]"
      >
        <FaStar />
      </motion.div>
      <motion.div
        animate={{ y: [0, -8, 0], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="absolute bottom-[20%] right-[30%] text-yellow-300/40 text-sm z-[1]"
      >
        <FaStar />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center px-6 pt-20">
        
        <motion.span
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block bg-yellow-500/20 text-yellow-400 border border-yellow-400/40 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
        >
          {t('heroTag')}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
        >
          {t('heroTitle1')} <br />
          <span className="text-yellow-400">{t('heroTitle2')}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-gray-200 text-lg sm:text-xl max-w-2xl mx-auto mb-10"
        >
          {t('heroDesc')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/umrah-packages"
            className="group flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-7 py-3.5 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            {t('viewUmrahPackages')}
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/contact"
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/40 px-7 py-3.5 rounded-full font-semibold backdrop-blur-sm transition-all duration-300 hover:scale-105"
          >
            <FiPhoneCall />
            {t('contactUs')}
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="grid grid-cols-3 gap-6 mt-16 max-w-xl mx-auto"
        >
          {[
            { number: '15+', label: t('statExperience') },
            { number: '10k+', label: t('statPilgrims') },
            { number: '100%', label: t('statSafe') },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <h3 className="text-yellow-400 text-2xl sm:text-3xl font-bold">
                {stat.number}
              </h3>
              <p className="text-gray-300 text-xs sm:text-sm mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Hero