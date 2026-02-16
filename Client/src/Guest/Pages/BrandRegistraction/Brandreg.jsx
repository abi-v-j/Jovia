import React from 'react'
import style from './Brandreg.module.css'
const Brandreg = () => {
  return (
    <div>
        <div className={style.main}>
                                                    <div className={style.head}>
                                                 <div className={style.heading}><h1> BRAND REGISTRACTION</h1></div>
                                                    <div>Name</div>
                                                    <div><input type="text" className={style.sub}/></div>
                                                        
                                                    <div>Email</div>
                                                    <div><input type="text" className={style.sub}/></div>
                                                    <div>Password</div>
                                                    <div><input type="text" className={style.sub}/></div>
                                                    <div>Logo</div>
                                                    <div><input type="text" className={style.sub}/></div>
                                                    <div>Proof</div>
                                                    <div><input type="text" className={style.sub}/></div>
                                                    <div>Link</div>
                                                    <div><input type="text" className={style.sub}/></div>
                                                    <div className={style.button}><div><input type="button" value="Submit"/></div></div>
                                                </div>
                                                </div>
    </div>
  )
}

export default Brandreg