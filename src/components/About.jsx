import { motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'
import { useLanguage } from '../context/LanguageContext'

const About = () => {
  const { t } = useLanguage()

  const features = [
    t('feature1'),
    t('feature2'),
    t('feature3'),
    t('feature4'),
  ]

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left - Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="/images/kaaba.avif"
              alt="Karwan-e-Amjadia"
              className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Floating Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="absolute -bottom-8 -right-6 bg-green-800 text-white p-6 rounded-2xl shadow-xl"
          >
            <h3 className="text-3xl font-bold text-yellow-400">15+</h3>
            <p className="text-sm mt-1">{t('statExperience')}</p>
          </motion.div>
        </motion.div>

        {/* Right - Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            {t('aboutTag')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6 leading-snug">
            {t('aboutTitle1')} <br />
            <span className="text-green-700">{t('aboutTitle2')}</span>
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            {t('aboutDesc')}
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="flex items-center gap-2"
              >
                <FiCheckCircle className="text-yellow-500 text-lg shrink-0" />
                <span className="text-gray-700 text-sm font-medium">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>

          <button className="bg-green-700 hover:bg-green-800 text-white px-7 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
            {t('learnMore')}
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default About