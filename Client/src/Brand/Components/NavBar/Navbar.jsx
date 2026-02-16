import React from 'react'
import style from './Navbar.module.css'
import { Link } from 'react-router'
import photo from '/logo2.png'
const Navbar = () => {
  return (
    <div className={style.main} >
      <div >
            <img className={style.name} src={photo}/>
           </div>
      <div><Link className={style.profile} to='/brand/myprofile'>MYPROFILE</Link></div>
      <div><Link className={style.product} to='/brand/product'>PRODUCT</Link></div>
      </div>
      
  )
}

export default Navbar