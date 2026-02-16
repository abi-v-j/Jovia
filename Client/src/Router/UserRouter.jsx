import React from 'react'
import { Route, Routes } from 'react-router'
import MyProfile from '../User/Pages/MyProfile/MyProfile'
import EditProfile from '../User/Pages/EditProfile/EditProfile'
import ChangePass from '../User/Pages/ChangePassword/ChangePass'

const UserRouter = () => {
  return (
   <Routes>
    <Route path='myprofile' element={<MyProfile/>}></Route>
    <Route path='editprofile' element={<EditProfile/>}></Route>
    <Route path='changepass' element={<ChangePass/>}></Route>
   </Routes>
  )
}

export default UserRouter