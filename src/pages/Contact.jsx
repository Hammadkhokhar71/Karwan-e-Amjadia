import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi'
import ContactForm from '../components/ContactForm'
import { useLanguage } from '../context/LanguageContext'

const Contact = () => {
  const { t } = useLanguage()

  const contactInfo = [
    {
      icon: <FiMapPin />,
      title: t('addressTitle'),
      detail: 'Shop No. 3A, Al Jaffar Square, Opposite Aaj TV, Gurumandir, Karachi, Pakistan',
    },
    {
      icon: <FiPhone />,
      title: t('phoneTitle'),
      detail: '0300-2396545',
    },
    {
      icon: <FiMail />,
      title: t('emailTitle'),
      detail: 'karwaneamjadia4193@gmail.com',
    },
    {
      icon: <FiClock />,
      title: t('timingTitle'),
      detail: t('timingDetail'),
    },
  ]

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
            {t('contactHeaderTag')}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            {t('contactHeaderTitle')}
          </h1>
          <p className="text-gray-200 max-w-2xl mx-auto">
            {t('contactHeaderDesc')}
          </p>
        </motion.div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                className="bg-gray-50 p-6 rounded-2xl text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-green-700 flex items-center justify-center text-white text-xl mb-4">
                  {info.icon}
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{info.title}</h3>
                <p className="text-gray-600 text-sm">{info.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-lg h-96"
          >
            <iframe
              title="Karwan-e-Amjadia Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13607.988!2d74.3436!3d31.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDMxJzEzLjQiTiA3NMKwMjAnMzcuMCJF!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </section>

      <ContactForm />
    </div>
  )
}

export default Contact