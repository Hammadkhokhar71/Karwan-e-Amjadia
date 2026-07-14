import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi'
import { useLanguage } from '../context/LanguageContext'

const Footer = () => {
  const year = new Date().getFullYear()
  const { t } = useLanguage()

  const socialLinks = [
    { icon: FaFacebookF, url: 'https://www.facebook.com/share/1Bt2mkQp8V/?mibextid=wwXIfr' },
    { icon: FaInstagram, url: 'https://www.instagram.com/karwan_e_amjadia1?utm_source=qr' },
    { icon: FaWhatsapp, url: 'https://wa.me/923002396545' },
  ]

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/images/logo.png"
                alt="Karwan-e-Amjadia Logo"
                className="w-14 h-14 object-contain"
              />
              <div className="leading-tight">
                <h1 className="text-white font-bold text-lg">
                  Karwan-e-Amjadia
                </h1>
                <p className="text-yellow-500 text-xs">{t('tagline')}</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              {t('aboutDesc')}
            </p>
            <div className="flex items-center gap-3 mt-5">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-gray-800 hover:bg-yellow-500 hover:text-gray-900 flex items-center justify-center transition-all duration-300"
                >
                  <social.icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-5">{t('quickLinks')}</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-yellow-500 transition-colors">{t('home')}</Link></li>
              <li><Link to="/hajj-packages" className="hover:text-yellow-500 transition-colors">{t('hajjPackages')}</Link></li>
              <li><Link to="/umrah-packages" className="hover:text-yellow-500 transition-colors">{t('umrahPackages')}</Link></li>
              <li><Link to="/about" className="hover:text-yellow-500 transition-colors">{t('aboutUs')}</Link></li>
              <li><Link to="/contact" className="hover:text-yellow-500 transition-colors">{t('contact')}</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-5">{t('ourServices')}</h3>
            <ul className="space-y-3 text-sm">
              <li>{t('hajjPackages')}</li>
              <li>{t('umrahPackages')}</li>
              <li>{t('service3Title')}</li>
              <li>{t('service5Title')}</li>
              <li>{t('service4Title')}</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-5">{t('getInTouch')}</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <FiMapPin className="text-yellow-500 mt-1 shrink-0" />
                <span>Shop No. 3A, Al Jaffar Square, Opposite Aaj TV, Gurumandir, Karachi, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="text-yellow-500 shrink-0" />
                <span>0300-2396545</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-yellow-500 shrink-0" />
                <span>karwaneamjadia4193@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>© {year} Karwan-e-Amjadia. {t('rightsReserved')}</p>
          <p>Made with ❤️ for Zaireen-e-Karam</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer