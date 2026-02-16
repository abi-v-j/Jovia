import React from 'react'
import style from './Navbar.module.css'
import { Link } from 'react-router'
import photo from '/logo2.png'
const Navbar = () => {
  return (
    <div className={style.main}>
      <div >
      <img className={style.name} src={photo}/>
     </div>
      <div><Link className={style.profile} to='/influencer/myprofile'>MYPROFILE</Link></div>
      <div><Link className={style.post} to='/influencer/post'>POST</Link></div>
      </div> 
  
  )
}

export default Navbar