import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiChevronLeft, FiChevronRight, FiImage } from 'react-icons/fi'
import { FaKaaba, FaMosque, FaUsers, FaHotel } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'
import { galleryImages } from '../data/galleryImages'

const pageLabels = {
  en: {
    headerTag: 'Gallery',
    headerTitle: 'Moments Captured On The Journey',
    headerDesc: 'A visual glimpse into the sacred places and beautiful moments of Hajj & Umrah.',
    makkah: 'Makkah Al-Mukarramah',
    madina: 'Madina Al-Munawwarah',
    moments: 'Pilgrims & Umrah Moments',
    hotel: 'Hotel & Accommodation',
  },
  ur: {
    headerTag: 'گیلری',
    headerTitle: 'سفر کے یادگار لمحات',
    headerDesc: 'حج و عمرہ کے مقدس مقامات اور خوبصورت لمحات کی ایک جھلک۔',
    makkah: 'مکہ مکرمہ',
    madina: 'مدینہ منورہ',
    moments: 'زائرین اور عمرہ کے لمحات',
    hotel: 'ہوٹل اور رہائش',
  },
  ar: {
    headerTag: 'معرض الصور',
    headerTitle: 'لحظات موثقة من الرحلة',
    headerDesc: 'لمحة بصرية عن الأماكن المقدسة واللحظات الجميلة للحج والعمرة.',
    makkah: 'مكة المكرمة',
    madina: 'المدينة المنورة',
    moments: 'لحظات الحجاج والعمرة',
    hotel: 'الفندق والإقامة',
  },
}

const Gallery = () => {
  const { language } = useLanguage()
  const [selectedImage, setSelectedImage] = useState(null)

  const labels = pageLabels[language]

  const sections = [
    { key: 'makkah', icon: <FaKaaba />, title: labels.makkah },
    { key: 'madina', icon: <FaMosque />, title: labels.madina },
    { key: 'moments', icon: <FaUsers />, title: labels.moments },
    { key: 'hotel', icon: <FaHotel />, title: labels.hotel },
  ]

  const getImagesBySection = (sectionKey) =>
    galleryImages.filter((img) => img.section === sectionKey)

  const openLightbox = (img) => setSelectedImage(img)
  const closeLightbox = () => setSelectedImage(null)

  const nextImage = (e) => {
    e.stopPropagation()
    const currentIndex = galleryImages.findIndex((img) => img.id === selectedImage.id)
    const nextIndex = (currentIndex + 1) % galleryImages.length
    setSelectedImage(galleryImages[nextIndex])
  }

  const prevImage = (e) => {
    e.stopPropagation()
    const currentIndex = galleryImages.findIndex((img) => img.id === selectedImage.id)
    const prevIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length
    setSelectedImage(galleryImages[prevIndex])
  }

  return (
    <div className="pt-24">
      
      {/* Page Header */}
      <section className="bg-gradient-to-r from-green-800 to-green-900 py-16 relative overflow-hidden">
        <div className="absolute top-10 left-10 w-40 h-40 bg-yellow-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-10 w-52 h-52 bg-yellow-500/10 rounded-full blur-3xl"></div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center px-6 relative z-10"
        >
          <span className="inline-flex items-center gap-2 bg-yellow-500/20 text-yellow-400 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <FiImage /> {labels.headerTag}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            {labels.headerTitle}
          </h1>
          <p className="text-gray-200 max-w-2xl mx-auto">
            {labels.headerDesc}
          </p>
        </motion.div>
      </section>

      {/* Gallery Sections */}
      {sections.map((section, sectionIndex) => (
        <section
          key={section.key}
          className={`py-16 ${sectionIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-10">
            
            {/* Section Heading */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-12 h-12 rounded-xl bg-green-700 flex items-center justify-center text-yellow-400 text-xl">
                {section.icon}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
                {section.title}
              </h2>
            </motion.div>

            {/* Images Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {getImagesBySection(section.key).map((img, index) => (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 0.97 }}
                  onClick={() => openLightbox(img)}
                  className="relative rounded-2xl overflow-hidden shadow-md cursor-pointer group h-52 sm:h-64"
                >
                  <img
                    src={img.src}
                    alt={img.title[language]}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white font-semibold text-sm sm:text-base">
                      {img.title[language]}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[100] flex items-center justify-center px-4"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-xl transition-colors z-10"
            >
              <FiX />
            </button>

            {/* Prev Arrow */}
            <button
              onClick={prevImage}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-xl transition-colors z-10"
            >
              <FiChevronLeft />
            </button>

            {/* Next Arrow */}
            <button
              onClick={nextImage}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-xl transition-colors z-10"
            >
              <FiChevronRight />
            </button>

            {/* Full Image */}
            <motion.div
              key={selectedImage.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full"
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title[language]}
                className="w-full max-h-[80vh] object-contain rounded-xl"
              />
              <p className="text-white text-center mt-4 font-medium text-lg">
                {selectedImage.title[language]}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Gallery