import { motion } from 'framer-motion'
import { FaKaaba, FaHotel, FaBusAlt, FaPassport, FaUserFriends, FaMapMarkedAlt } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'

const Services = () => {
  const { t } = useLanguage()

  const services = [
    {
      icon: <FaKaaba />,
      title: t('service1Title'),
      desc: t('service1Desc'),
    },
    {
      icon: <FaMapMarkedAlt />,
      title: t('service2Title'),
      desc: t('service2Desc'),
    },
    {
      icon: <FaHotel />,
      title: t('service3Title'),
      desc: t('service3Desc'),
    },
    {
      icon: <FaBusAlt />,
      title: t('service4Title'),
      desc: t('service4Desc'),
    },
    {
      icon: <FaPassport />,
      title: t('service5Title'),
      desc: t('service5Desc'),
    },
    {
      icon: <FaUserFriends />,
      title: t('service6Title'),
      desc: t('service6Desc'),
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block bg-yellow-100 text-yellow-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            {t('servicesTag')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            {t('servicesTitle1')} <span className="text-green-700">{t('servicesTitle2')}</span>
          </h2>
          <p className="text-gray-600">
            {t('servicesDesc')}
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100 group"
            >
              <div className="w-16 h-16 rounded-xl bg-green-700 group-hover:bg-yellow-500 flex items-center justify-center text-white text-2xl mb-6 transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services