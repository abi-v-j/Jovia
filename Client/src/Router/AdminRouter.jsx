import React from 'react'

import District from '../Admin/Pages/District/District'
import { Route, Routes } from 'react-router'
import Dashboard from '../Admin/Pages/DashBoard/Dashboard'
import Category from '../Admin/Pages/Category/Category'
import Subcategory from '../Admin/Pages/Subcategory/Subcategory'
import Place from '../Admin/Pages/Place/Place'

const AdminRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />}></Route>
      <Route path="category" element={<Category />}></Route>
      <Route path="subcategory" element={<Subcategory/>}></Route>
      <Route path="district" element={<District />}></Route>
      <Route path="place" element={<Place/>}></Route>
    </Routes>
  )
}
export default AdminRouter
