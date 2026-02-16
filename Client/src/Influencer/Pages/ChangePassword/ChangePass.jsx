import React from 'react'
import style from './ChangePass.module.css'
const ChangePass = () => {
  return (
    <div>
      <div className={style.main}>
                                                                  <div className={style.head}>
                                                               <div className={style.heading}><h1>CHANGEPASSWORD</h1></div>
                                                                  <div>Old Password</div>
                                                                  <div><input type="text" className={style.sub}/></div>
                                                                      
                                                                  <div>New Password</div>
                                                                  <div><input type="text" className={style.sub}/></div>
                                                                  
                                                                  <div>Conform Password</div>
                                                                  <div><input type="text" className={style.sub}/></div>
              
                                                                  
                                                                  
                                                                  <div className={style.button}><div><input type="button" value="Submit"/>
                                                                   <input type="button" value="Cancel"/></div></div>
                                                              </div>
                                                              </div>
                                                              <div></div>
    </div>
  )
}

export default ChangePass