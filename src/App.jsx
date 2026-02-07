import { useState } from 'react'
import Navbar from './components/Navbar'
import About from './components/About'
import Blogs from './components/Blogs'
import Contact from './components/Contact'
import Menu from './components/Menu'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <About />
      <Contact/>
      <Blogs />
      <Menu />
     <Footer/>
    </>

  )
}

export default App
