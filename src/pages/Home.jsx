import Hero from '../components/Hero'
import PrayerTimesWidget from '../components/PrayerTimesWidget'
import HajjCountdown from '../components/HajjCountdown'
import About from '../components/About'
import Services from '../components/Services'
import Packages from '../components/Packages'
import Testimonials from '../components/Testimonials'
import ContactForm from '../components/ContactForm'

const Home = () => {
  return (
    <>
      <Hero />
      <PrayerTimesWidget />
   
      <About />
      <Services />
      <Packages />
      <Testimonials />
      <ContactForm />
    </>
  )
}

export default Home