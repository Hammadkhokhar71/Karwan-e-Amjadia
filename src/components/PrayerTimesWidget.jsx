import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSun, FiSunrise, FiSunset, FiMoon, FiCloud, FiX, FiClock, FiBookOpen } from 'react-icons/fi'
import { useLanguage } from '../context/LanguageContext'
import { prayerDetails } from '../data/prayerDetails'

const PrayerTimesWidget = () => {
  const { language } = useLanguage()
  const [timings, setTimings] = useState(null)
  const [hijriDate, setHijriDate] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [selectedPrayer, setSelectedPrayer] = useState(null)

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      try {
        const response = await fetch(
          'https://api.aladhan.com/v1/timingsByCity?city=Makkah&country=SaudiArabia&method=4'
        )
        const data = await response.json()

        if (data.code === 200) {
          setTimings(data.data.timings)
          setHijriDate(data.data.date.hijri)
        } else {
          setError(true)
        }
      } catch (err) {
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    fetchPrayerTimes()
  }, [])

  const prayers = timings
    ? [
        { key: 'Fajr', name: { en: 'Fajr', ur: 'فجر', ar: 'الفجر' }, time: timings.Fajr, icon: <FiCloud /> },
        { key: 'Dhuhr', name: { en: 'Dhuhr', ur: 'ظہر', ar: 'الظهر' }, time: timings.Dhuhr, icon: <FiSun /> },
        { key: 'Asr', name: { en: 'Asr', ur: 'عصر', ar: 'العصر' }, time: timings.Asr, icon: <FiSunrise /> },
        { key: 'Maghrib', name: { en: 'Maghrib', ur: 'مغرب', ar: 'المغرب' }, time: timings.Maghrib, icon: <FiSunset /> },
        { key: 'Isha', name: { en: 'Isha', ur: 'عشاء', ar: 'العشاء' }, time: timings.Isha, icon: <FiMoon /> },
      ]
    : []

  const hijriMonths = {
    en: hijriDate?.month?.en,
    ur: hijriDate?.month?.ar,
    ar: hijriDate?.month?.ar,
  }

  const modalLabels = {
    en: { rakatLabel: 'Rakat', timeLabel: 'Time', hadithLabel: 'Hadith' },
    ur: { rakatLabel: 'رکعات', timeLabel: 'وقت', hadithLabel: 'حدیث' },
    ar: { rakatLabel: 'الركعات', timeLabel: 'الوقت', hadithLabel: 'حديث' },
  }

  if (loading) {
    return (
      <section className="py-10 bg-gradient-to-r from-green-800 to-green-900">
        <div className="max-w-6xl mx-auto px-6 text-center text-white text-sm">
          Loading prayer times...
        </div>
      </section>
    )
  }

  if (error || !timings) {
    return null
  }

  return (
    <>
      <section className="py-10 bg-gradient-to-r from-green-800 to-green-900 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-40 h-40 bg-yellow-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-yellow-500/10 rounded-full blur-3xl"></div>

        <div className="max-w-6xl mx-auto px-6 sm:px-10 relative z-10">
          
          {/* Hijri Date */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-6"
          >
            <p className="text-yellow-400 text-sm font-medium">Makkah Al-Mukarramah</p>
            <h3 className="text-white text-lg sm:text-xl font-bold">
              {hijriDate?.day} {hijriMonths[language]} {hijriDate?.year} AH
            </h3>
          </motion.div>

          {/* Prayer Times */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {prayers.map((prayer, index) => (
              <motion.button
                key={prayer.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedPrayer(prayer)}
                className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center hover:bg-white/15 transition-all duration-300 cursor-pointer"
              >
                <div className="text-yellow-400 text-xl mb-2 flex justify-center">
                  {prayer.icon}
                </div>
                <p className="text-gray-300 text-xs mb-1">{prayer.name[language]}</p>
                <p className="text-white font-bold text-sm">{prayer.time}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Prayer Detail Modal */}
      <AnimatePresence>
        {selectedPrayer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPrayer(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-md w-full p-7 relative shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPrayer(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition-colors"
              >
                <FiX />
              </button>

              {/* Icon + Name */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-14 h-14 rounded-full bg-green-700 flex items-center justify-center text-yellow-400 text-2xl">
                  {selectedPrayer.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">
                    {selectedPrayer.name[language]}
                  </h3>
                  <p className="text-gray-500 text-sm flex items-center gap-1.5">
                    <FiClock className="text-yellow-500" />
                    {modalLabels[language].timeLabel}: {selectedPrayer.time}
                  </p>
                </div>
              </div>

              {/* Rakat */}
              <div className="bg-green-50 rounded-xl p-4 mb-4">
                <p className="text-green-700 font-semibold text-sm mb-1">
                  {modalLabels[language].rakatLabel}
                </p>
                <p className="text-gray-700 text-sm">
                  {prayerDetails[selectedPrayer.key][language].rakat}
                </p>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {prayerDetails[selectedPrayer.key][language].description}
              </p>

              {/* Hadith */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex gap-3">
                <FiBookOpen className="text-yellow-600 text-lg shrink-0 mt-0.5" />
                <p className="text-gray-700 text-sm italic leading-relaxed">
                  {prayerDetails[selectedPrayer.key][language].hadith}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default PrayerTimesWidget