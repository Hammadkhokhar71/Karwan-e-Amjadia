import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiCheck, FiStar } from 'react-icons/fi'
import { umrahPackages } from '../data/packages'
import { useLanguage } from '../context/LanguageContext'

const Packages = () => {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            {t('packagesTag')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            {t('packagesTitle1')} <span className="text-green-700">{t('packagesTitle2')}</span>
          </h2>
          <p className="text-gray-600">
            {t('packagesDesc')}
          </p>
        </motion.div>

        {/* Package Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {umrahPackages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className={`relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 border ${
                pkg.popular ? 'border-yellow-400 border-2' : 'border-gray-100'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-4 right-4 z-10 bg-yellow-500 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                  <FiStar /> {t('popular')}
                </div>
              )}

              <div className="h-52 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-gray-800">
                    {pkg.title}
                  </h3>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full font-medium">
                    {pkg.duration}
                  </span>
                </div>

                <p className="text-2xl font-bold text-green-700 mb-4">
                  {pkg.price}
                  <span className="text-sm text-gray-500 font-normal"> {t('perPerson')}</span>
                </p>

                <div className="space-y-2 mb-6">
                  {pkg.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <FiCheck className="text-yellow-500 shrink-0" />
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/contact"
                  className="block text-center bg-green-700 hover:bg-green-800 text-white py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
                >
                  {t('bookPackage')}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            to="/umrah-packages"
            className="inline-block border-2 border-green-700 text-green-700 hover:bg-green-700 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
          >
            {t('viewAllPackages')}
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default Packages