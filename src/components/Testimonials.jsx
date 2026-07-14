import { motion } from 'framer-motion'
import { FaQuoteLeft, FaStar } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'

const Testimonials = () => {
  const { t } = useLanguage()

  const reviews = [
    {
      name: 'Muhammad Aslam',
      location: 'Lahore',
      rating: 5,
      text: 'Karwan-e-Amjadia ki khidmaat behtareen thi. Rehaish Haram Shareef ke bilkul qareeb thi aur guide bhi bohat helpful thay. Alhamdulillah safar bohat sukoon se guzra.',
    },
    {
      name: 'Ayesha Siddiqui',
      location: 'Karachi',
      rating: 5,
      text: 'Family ke sath Umrah package liya tha, sab kuch time par aur organized tha. Staff ka rawaiya bohat acha tha. Highly recommend karti hoon.',
    },
    {
      name: 'Abdul Rehman',
      location: 'Islamabad',
      rating: 5,
      text: 'Visa processing se le kar wapsi tak har cheez smooth thi. Karwan-e-Amjadia ne wakai apna wada pura kiya. Jazakallah Khair!',
    },
  ]

  return (
    <section className="py-20 bg-green-900 relative overflow-hidden">
      
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block bg-yellow-500/20 text-yellow-400 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            {t('testimonialsTag')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t('testimonialsTitle1')} <span className="text-yellow-400">{t('testimonialsTitle2')}</span>
          </h2>
          <p className="text-gray-300">
            {t('testimonialsDesc')}
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className="bg-white/10 backdrop-blur-sm border border-white/10 p-7 rounded-2xl hover:bg-white/15 transition-all duration-300"
            >
              <FaQuoteLeft className="text-yellow-400 text-2xl mb-4 opacity-70" />
              
              <p className="text-gray-200 text-sm leading-relaxed mb-6">
                {review.text}
              </p>

              <div className="flex items-center gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-sm" />
                ))}
              </div>

              <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center text-green-900 font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm">
                    {review.name}
                  </h4>
                  <p className="text-gray-400 text-xs">{review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials