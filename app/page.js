import React from 'react'
import Navbar from './component/Navbar/page'
import Home from './component/Home/page'
import AboutMe from './component/AboutMe/page'
import MySkills from "./component/MySkills/page"
import Projects from "./component/Projects/page"
import Footer from "./component/Footer/page"

const page = () => {
  return (
    <div>
      <Navbar/>
      <Home/>
      <AboutMe/>
      <MySkills/>
      <Projects/>
      <Footer/>
    </div>
  )
}

export default page