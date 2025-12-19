import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Services } from './sections/Services'
import { Doctors } from './sections/Doctors'
import { Testimonials } from './sections/Testimonials'
import { Booking } from './sections/Booking'
import { Contacts } from './sections/Contacts'
import { Footer } from './sections/Footer'

function App() {
  return (
    <div className="relative overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Doctors />
        <Testimonials />
        <Booking />
        <Contacts />
      </main>
      <Footer />
    </div>
  )
}

export default App
