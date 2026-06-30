import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import WhyUs from './components/WhyUs.jsx'
import Reviews from './components/Reviews.jsx'
import Booking from './components/Booking.jsx'
import Location from './components/Location.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-enamel">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Reviews />
        <Booking />
        <Location />
      </main>
      <Footer />
    </div>
  )
}
