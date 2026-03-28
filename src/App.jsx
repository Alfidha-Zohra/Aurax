import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutUs from './components/AboutUs'
import Services from './components/Services'
import Process from './components/Process'
import ChooseUs from './components/ChooseUs'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <Services />
        <Process />
        <ChooseUs />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
