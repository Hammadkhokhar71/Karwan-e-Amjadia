import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaKaaba } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'

// ⚠️ YAHAN HAR SAAL DATE UPDATE KARNI HAI
// Agle Hajj ki approximate date (9 Zil-Hijjah, Youm-e-Arafah) yahan dalein
// Format: 'YYYY-MM-DDT00:00:00'
const NEXT_HAJJ_DATE = '2027-05-16T00:00:00'

const countdownLabels = {
  en: { title: 'Countdown to Next Hajj', days: 'Days', hours: 'Hours', mins: 'Mins', secs: 'Secs' },
  ur: { title: 'اگلے حج تک شمار', days: 'دن', hours: 'گھنٹے', mins: 'منٹ', secs: 'سیکنڈ' },
  ar: { title: 'العد التنازلي للحج القادم', days: 'أيام', hours: 'ساعات', mins: 'دقائق', secs: 'ثواني' },
}

const HajjCountdown = () => {
  const { language } = useLanguage()
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 })

  useEffect(() => {
    const target = new Date(NEXT_HAJJ_DATE).getTime()

    const updateCountdown = () => {
      const now = new Date().getTime()
      const distance = target - now

      if (distance < 0) {
        setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 })
        return
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        mins: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        secs: Math.floor((distance % (1000 * 60)) / 1000),
      })
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)
    return () => clearInterval(interval)
  }, [])

  const labels = countdownLabels[language]

  const boxes = [
    { value: timeLeft.days, label: labels.days },
    { value: timeLeft.hours, label: labels.hours },
    { value: timeLeft.mins, label: labels.mins },
    { value: timeLeft.secs, label: labels.secs },
  ]

  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 sm:px-10 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <FaKaaba className="text-green-700 text-2xl" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
              {labels.title}
            </h2>
          </div>

          <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-2xl mx-auto mt-8">
            {boxes.map((box, index) => (
              <motion.div
                key={box.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-green-700 to-green-900 rounded-2xl p-4 sm:p-6 shadow-lg"
              >
                <motion.p
                  key={box.value}
                  initial={{ opacity: 0.5 }}
                  animate={{ opacity: 1 }}
                  className="text-2xl sm:text-4xl font-bold text-yellow-400"
                >
                  {String(box.value).padStart(2, '0')}
                </motion.p>
                <p className="text-gray-300 text-xs sm:text-sm mt-1">{box.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HajjCountdown