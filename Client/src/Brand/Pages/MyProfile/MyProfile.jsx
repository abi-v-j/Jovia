import React from 'react'
import style from './MyProfile.module.css'
const MyProfile = () => {
  return (
    <div className={style.main} >
              
                      <div className={style.head}>
                      <div>
                          <div className={style.photo}><div className={style.profile}></div></div>
                          </div>
                          <div className={style.g}>
                      <div>Name</div>
                      <div></div>
                      <div>Address</div>
                      <div></div>
                      <div>Email</div>
                      <div></div>
                      <div>Contact</div>
                      <div></div>
                      </div>
                      <div className={style.button1}>
                      <div className={style.button}><div><input type="button" value="Edit"/></div></div>
                      <div className={style.button}><div><input type="button" value="ChangePassword"/></div></div>
                      </div>
                  </div>
            </div>
  )
}

export default MyProfile