import React from 'react'
import style from './NavBar.module.css'
import { Link } from 'react-router'
import LoginIcon from '@mui/icons-material/Login';
import AppRegistrationIcon from '@mui/icons-material/AppRegistration';
import photo from '/logo2.png'
const Navbar = () => {
  return (
    <div className={style.main} >
     <div >
      <img className={style.name} src={photo}/>
     </div>
      <div className={style.loicon}>
           <div className={style.icon}>
              <div><LoginIcon/></div>
              <div><Link className={style.login} to='/guest/login'>LOGIN</Link></div> </div>
             


              {/* <div className={style.icon2}>
                <div><AppRegistrationIcon/></div>
                <div><Link className={style.icon2} to='/guest/registraction'>REGISTER</Link> </div>
              </div> */}

             <div  className={style.drop} 
            onClick={()=> setopen(!open)}><div><AppRegistrationIcon/>REGISTERATION</div>
            {open &&(
            <div className={style.location}>
              <div><Link className={style.icon2} to='/guest/registraction'>REGISTER</Link> </div>
             <Link className={style.d} to='/guest/brandreg'>BRANDREGISTER</Link>
            
              
</div>
            )}
            </div></div></div>
    
  )
}

export default Navbar




