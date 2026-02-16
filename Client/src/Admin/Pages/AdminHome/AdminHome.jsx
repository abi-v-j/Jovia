import React from 'react'
import { Sidebar } from '../../Components/SideBar/Sidebar'
import { Navbar } from '../../Components/NavBar/Navbar'
import style from './AdminHome.module.css'
import AdminRouter from '../../../Router/AdminRouter'
export const AdminHome = () => {
  return (
    <div className={style.main}>
        <div><Sidebar/></div>
        <div>
            <div><Navbar/></div>
            <div><AdminRouter/> </div>
        </div>

    </div>
  )
}
export default AdminHome
