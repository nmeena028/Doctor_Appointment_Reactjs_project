import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'

import NavBar from "./component/NavBar.jsx"
import Home from "./pages/Home.jsx"
import About from './pages/About.jsx'
import BookDoctor from './pages/BookDoctor.jsx'
import Doctors from './pages/Doctors.jsx' 

export default function App() {
  return (
    <BrowserRouter>
       <NavBar />
         <Routes>
            <Route path='/' element={<Home />}/>
            <Route path='/doctors' element={<Doctors />} />
            <Route path='/book/:id' element={<BookDoctor />} />
            <Route path='/about' element={<About/>}/>
         </Routes>
    
    
    </BrowserRouter>
    
  )
}
