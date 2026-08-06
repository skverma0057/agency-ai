import React, { useState } from 'react'
import Navbar from './componets/Navbar'
import Hero from './componets/Hero'
import Trustedby from './componets/Trustedby'
import Services from './componets/Services'
import OurWork from './componets/OurWork'
import Teams from './componets/Teams'
import ContactUs from './componets/ContactUs'
import {Toaster} from 'react-hot-toast'
import Footer from './componets/Footer'
const App = () => {
   const [theme,setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') :'light')

   return (
    <div className='dark:bg-black relative'>
      <Toaster></Toaster>
      <Navbar theme={theme} setTheme={setTheme}/>
      <Hero/>
      <Trustedby/>
      <Services/>
      <OurWork></OurWork>
      <Teams></Teams>
      <ContactUs></ContactUs>
      <Footer theme={theme}/>

      
    </div>
  )
}

export default App

