import React from 'react'
import { Route, Routes } from 'react-router'
import MyProfile from '../Influencer/Pages/MyProfile/MyProfile'
import EditProfile from '../Influencer/Pages/EditProfile/EditProfile'
import ChangePass from '../Influencer/Pages/ChangePassword/ChangePass'
import Post from '../Influencer/Pages/Post/Post'

const InfluencerRouter = () => {
  return (
    <Routes>
        <Route path='myprofile' element={<MyProfile/>}></Route>
        <Route path='editprofile' element={<EditProfile/>}></Route>
        <Route path='changepass' element={<ChangePass/>}></Route>
        <Route path='post' element={<Post/>}></Route>
    </Routes>
  )
}

export default InfluencerRouter