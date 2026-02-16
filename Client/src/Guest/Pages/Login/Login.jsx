import React from 'react'
import style from './Login.module.css'
const Login = () => {
  return (
    <div >
         <div className={style.main}>
                                    <div className={style.head}>
                                 <div className={style.heading}><h1>LOGIN</h1></div>
                                    <div>EMAIL</div>
                                    <div><input type="text" className={style.sub}/></div>
                                        
                                    <div>PASSWORD</div>
                                    <div><input type="text" className={style.sub}/></div>
                                    <div className={style.button}><div><input className={style.b} type="button" value="Submit"/></div></div>
                                </div>
                                </div>
    </div>
  )
}

export default Login