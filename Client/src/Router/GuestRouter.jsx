import React from 'react'
import { Route, Routes } from 'react-router'
import Login from '../Guest/Pages/Login/Login'
import Registraction from '../Guest/Pages/Registraction/Registraction'
import Brandreg from '../Guest/Pages/BrandRegistraction/Brandreg'

const GuestRouter = () => {
  return (
    <Routes>
        <Route path="login" element={<Login/>}></Route>
        <Route path="registraction" element={<Registraction/>}></Route>
        <Route path="brandreg" element={<Brandreg/>}></Route>
    </Routes>
  )
}

export default GuestRouter