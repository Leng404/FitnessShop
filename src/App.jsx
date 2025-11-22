import React from 'react'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import Footer from './components/Footer';
import Offcanvas from './components/Offcanvas'


const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Card/>
      <Offcanvas/>
      <Footer/>
      
      
    </div>
  )
}

export default App
