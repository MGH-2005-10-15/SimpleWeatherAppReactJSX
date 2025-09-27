/* App.jsx */
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import { useState } from 'react'


function App() {


  return (
    <>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
      </Routes>
    </>
  )
}

export default App
