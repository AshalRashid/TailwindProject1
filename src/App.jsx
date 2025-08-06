import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './Component/Header'
import Slide from './Component/Slide'
import Boxes from './Component/Boxes'
import Slide2 from './Component/Slide2'
import Slide3 from './Component/Slide3.'
import Bannar from './Component/Bannar'
import Cards from './Component/Cards'
import PeopleCard from './Component/PeopleCard'
import Blog from './Component/Blog'
import ContactUs from './Component/Contact'
function App() {


  return (
    <>
    <Header/>
    <Slide/>
    <Boxes/>
    <Slide2/>
    <Slide3/>
    <Bannar/>
    <Cards/>
    <PeopleCard/>
    <Blog/>
    <ContactUs/>
    </>
  )
}

export default App
