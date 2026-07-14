import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiCheck, FiStar } from 'react-icons/fi'
import { FaMapMarkedAlt } from 'react-icons/fa'
import { umrahPackages } from '../data/packages'
import ContactForm from '../components/ContactForm'

const UmrahPackages = () => {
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
            <FaMapMarkedAlt /> Umrah Packages
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            Apna Umrah Package Chunein
          </h1>
          <p className="text-gray-200 max-w-2xl mx-auto">
            Economy se le kar VIP tak, har budget ke mutabiq packages —
            Karwan-e-Amjadia ke sath apna Umrah aasan banayein.
          </p>
        </motion.div>
      </section>

      {/* Packages Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-10">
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
                    <FiStar /> Popular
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
                    <span className="text-sm text-gray-500 font-normal"> / person</span>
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
                    Abhi Book Karein
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Info Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-yellow-50 border border-yellow-200 rounded-2xl p-6 text-center"
          >
            <p className="text-gray-700 text-sm">
              📌 Note: Tamam packages mein visa, ticket aur rehaish shamil
              hai. Zyada maloomat ke liye hamari team se rabta karein.
            </p>
          </motion.div>
        </div>
      </section>

      <ContactForm />
    </div>
  )
}

export default UmrahPackages