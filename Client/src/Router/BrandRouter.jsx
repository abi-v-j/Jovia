import React from 'react'
import { Route, Routes } from 'react-router'
import MyProfile from '../Brand/Pages/MyProfile/MyProfile'
import EditProfile from '../Brand/Pages/EditProfile/EditProfile'
import ChangePass from '../Brand/Pages/ChangePassword/ChangePass'
import Product from '../Brand/Pages/Product/Product'

const BrandRouter = () => {
  return (
   <Routes>
    <Route path='myprofile' element={<MyProfile/>}></Route>
    <Route path='editprofile' element={<EditProfile/>}></Route>
    <Route path='changepass' element={<ChangePass/>}></Route>
    <Route path='product' element={<Product/>}></Route>
   </Routes>
  )
}

export default BrandRouter