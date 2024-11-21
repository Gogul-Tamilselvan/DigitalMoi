import React from 'react'
import Hero from './Hero'
import About from './About'
import Services from './Services'
import Contact from './Contact'
import NavBar from './NavBar'

const FullPage = () => {
  return (
    <div>
        <NavBar/>
        <Hero/>
        <About/>
        <Services/>
        <Contact/>
    </div>
  )
}

export default FullPage