import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiCheckCircle, FiTarget, FiEye, FiHeart, FiArrowRight } from 'react-icons/fi'
import { FaKaaba } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'

const AboutUs = () => {
  const { t } = useLanguage()

  const values = [
    { icon: <FiTarget />, title: t('missionTitle'), desc: t('missionDesc') },
    { icon: <FiEye />, title: t('visionTitle'), desc: t('visionDesc') },
    { icon: <FiHeart />, title: t('valuesTitle'), desc: t('valuesDesc') },
  ]

  const team = [
    { name: 'Hafiz Amjad Ali', role: t('roleFounder'), initial: 'A' },
    { name: 'Muhammad Bilal', role: t('roleOperations'), initial: 'B' },
    { name: 'Sana Fatima', role: t('roleCustomer'), initial: 'S' },
    { name: 'Zeeshan Khan', role: t('roleGuide'), initial: 'Z' },
  ]

  const milestones = [
    { number: '15+', label: t('statExperience') },
    { number: '10,000+', label: t('statPilgrims') },
    { number: '500+', label: t('statGroups') },
    { number: '100%', label: t('statSafe') },
  ]

  const badges = [t('badge1'), t('badge2'), t('badge3')]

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
          <span className="inline-block bg-yellow-500/20 text-yellow-400 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            {t('aboutHeaderTag')}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            {t('aboutHeaderTitle')}
          </h1>
          <p className="text-gray-200 max-w-2xl mx-auto">
            {t('aboutHeaderDesc')}
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="/images/madina.avif"
              alt="Karwan-e-Amjadia History"
              className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              {t('storyTitle1')} <span className="text-green-700">{t('storyTitle2')}</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              {t('storyPara1')}
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              {t('storyPara2')}
            </p>

            <div className="space-y-3">
              {badges.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <FiCheckCircle className="text-yellow-500" />
                  <span className="text-gray-700 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              {t('principlesTitle1')} <span className="text-green-700">{t('principlesTitle2')}</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-white p-8 rounded-2xl shadow-md text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-green-700 flex items-center justify-center text-white text-2xl mb-5">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="inline-block bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              {t('teamTag')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              {t('teamTitle1')} <span className="text-green-700">{t('teamTitle2')}</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="text-center bg-gray-50 p-6 rounded-2xl hover:shadow-lg transition-all duration-300"
              >
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-green-700 to-green-900 flex items-center justify-center text-yellow-400 text-2xl font-bold mb-4">
                  {member.initial}
                </div>
                <h4 className="font-bold text-gray-800">{member.name}</h4>
                <p className="text-gray-500 text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner Section (Milestones + Call To Action) */}
      <section className="relative py-24 bg-gradient-to-br from-green-900 via-green-800 to-green-900 overflow-hidden">
        
        <div className="absolute top-0 left-0 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-10 -right-10 text-yellow-500/5 text-[250px]"
        >
          <FaKaaba />
        </motion.div>

        <div className="max-w-6xl mx-auto px-6 sm:px-10 relative z-10">
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {milestones.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="text-center"
              >
                <h3 className="text-3xl sm:text-4xl font-bold text-yellow-400 mb-2">
                  {item.number}
                </h3>
                <p className="text-gray-300 text-sm sm:text-base">{item.label}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center border-t border-white/10 pt-14"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
              {t('ctaTitle1')} <span className="text-yellow-400">{t('ctaTitle2')}</span>
            </h2>
            <p className="text-gray-300 max-w-xl mx-auto mb-8">
              {t('ctaDesc')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="group flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-green-900 px-8 py-3.5 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                {t('ctaContactBtn')}
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/umrah-packages"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/40 px-8 py-3.5 rounded-full font-semibold backdrop-blur-sm transition-all duration-300 hover:scale-105"
              >
                {t('ctaViewPackagesBtn')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs