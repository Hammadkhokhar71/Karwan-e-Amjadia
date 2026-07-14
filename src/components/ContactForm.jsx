import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiUser, FiMail, FiPhone, FiMessageSquare, FiSend } from 'react-icons/fi'
import { useLanguage } from '../context/LanguageContext'

const ContactForm = () => {
  const { t } = useLanguage()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    package: 'Umrah Package',
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Naam likhna zaroori hai'
    if (!formData.email.trim()) {
      newErrors.email = 'Email likhna zaroori hai'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Sahi email address likhein'
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number likhna zaroori hai'
    } else if (formData.phone.length < 10) {
      newErrors.phone = 'Sahi phone number likhein'
    }
    if (!formData.message.trim()) newErrors.message = 'Paigham likhna zaroori hai'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      console.log('Form Data:', formData)
      setSubmitted(true)
      setFormData({
        name: '',
        email: '',
        phone: '',
        package: 'Umrah Package',
        message: '',
      })

      setTimeout(() => setSubmitted(false), 4000)
    }
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 sm:px-10">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-yellow-100 text-yellow-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            {t('contactFormTag')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            {t('contactFormTitle1')} <span className="text-green-700">{t('contactFormTitle2')}</span>
          </h2>
          <p className="text-gray-600">
            {t('contactFormDesc')}
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="bg-white p-8 sm:p-10 rounded-2xl shadow-lg space-y-6"
        >
          <div className="grid sm:grid-cols-2 gap-6">
            
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('fullName')}
              </label>
              <div className="relative">
                <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t('namePlaceholder')}
                  className={`w-full pl-11 pr-4 py-3 rounded-xl border ${
                    errors.name ? 'border-red-400' : 'border-gray-200'
                  } focus:outline-none focus:ring-2 focus:ring-green-600 transition-all`}
                />
              </div>
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('emailAddress')}
              </label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="apna@email.com"
                  className={`w-full pl-11 pr-4 py-3 rounded-xl border ${
                    errors.email ? 'border-red-400' : 'border-gray-200'
                  } focus:outline-none focus:ring-2 focus:ring-green-600 transition-all`}
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('phoneNumber')}
              </label>
              <div className="relative">
                <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="03XX-XXXXXXX"
                  className={`w-full pl-11 pr-4 py-3 rounded-xl border ${
                    errors.phone ? 'border-red-400' : 'border-gray-200'
                  } focus:outline-none focus:ring-2 focus:ring-green-600 transition-all`}
                />
              </div>
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Package Select */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('selectPackage')}
              </label>
              <select
                name="package"
                value={formData.package}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-600 transition-all"
              >
                <option>Umrah Package</option>
                <option>Hajj Package</option>
                <option>VIP Package</option>
                <option>Family Package</option>
              </select>
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('message')}
            </label>
            <div className="relative">
              <FiMessageSquare className="absolute left-4 top-4 text-gray-400" />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                placeholder={t('messagePlaceholder')}
                className={`w-full pl-11 pr-4 py-3 rounded-xl border ${
                  errors.message ? 'border-red-400' : 'border-gray-200'
                } focus:outline-none focus:ring-2 focus:ring-green-600 transition-all resize-none`}
              ></textarea>
            </div>
            {errors.message && (
              <p className="text-red-500 text-xs mt-1">{errors.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-green-700 hover:bg-green-800 text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-300"
          >
            <FiSend />
            {t('send')}
          </motion.button>

          {/* Success Message */}
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-100 text-green-700 text-center py-3 rounded-xl font-medium"
            >
              {t('successMsg')}
            </motion.div>
          )}
        </motion.form>
      </div>
    </section>
  )
}

export default ContactForm