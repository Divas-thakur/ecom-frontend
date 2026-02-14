import React, { useState } from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './page/Home'
import View from './page/View'
import Navbar from './component/Navbar'
import Cart from './page/Cart'
import Login from './page/Login'
import Signup from './page/Signup'
import { ToastContainer, toast } from 'react-toastify';
import About from './page/About'
import Contact from './page/Contact'

const App = () => {


 
  return (
    <div>
      {/* <h1>this is my home page</h1> */}
      <BrowserRouter>
       <Navbar  />
      
      <Routes>
        <Route path='/' element={<Login/>}></Route>
        <Route path='/signup' element={<Signup/>}></Route>
     
        <Route path='/home' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>

        <Route path='/view' element={<View/>}></Route>
        <Route path='/cart' element={<Cart/>}></Route>
         {/* yha ye bhi likh sakte ho setcartItem={setcartItem} */}
      </Routes>
      <ToastContainer/>
      </BrowserRouter>

    </div>
  )
}

export default App