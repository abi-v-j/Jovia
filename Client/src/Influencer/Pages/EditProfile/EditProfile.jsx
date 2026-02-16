import React from 'react'
import style from './EditProfile.module.css'
const EditProfile = () => {
  return (
    <div>
       <div className={style.main}>
                                                          <div className={style.head}>
                                                       <div className={style.heading}><h1>EDITPROFILE</h1></div>
                                                          <div>Name</div>
                                                          <div><input type="text" className={style.sub}/></div>
                                                              
                                                          <div>Email</div>
                                                          <div><input type="text" className={style.sub}/></div>
                                                          
                                                          <div>Address</div>
                                                          <div><input type="text" className={style.sub}/></div>
      
                                                          <div>Contact</div>
                                                          <div><input type="text" className={style.sub}/></div>
                                                          
                                                          <div className={style.button}><div><input type="button" value="Edit"/>
                                                           <input type="button" value="Save"/></div></div>
                                                      </div>
                                                      </div>
                                                      <div></div>
    </div>
  )
}

export default EditProfile