import React from 'react'
import style from './Registraction.module.css'
const Registraction = () => {
  return (
    <div>
        <div className={style.main}>
                                            <div className={style.head}>
                                         <div className={style.heading}><h1>REGISTRACTION</h1></div>
                                            <div>Name</div>
                                            <div><input type="text" className={style.sub}/></div>
                                                
                                            <div>Email</div>
                                            <div><input type="text" className={style.sub}/></div>
                                            <div>Password</div>
                                            <div><input type="text" className={style.sub}/></div>
                                            <div>Address</div>
                                            <div><input type="text" className={style.sub}/></div>
                                            <div>Contact</div>
                                            <div><input type="text" className={style.sub}/></div>
                                            <div>District</div>
                                            <div><select className={style.select}>
                                                    <option>...select..</option>
                                                    </select></div>
                                            <div>Place</div>
                                            <div><select className={style.select}>
                                                    <option>...select..</option>
                                                    </select></div>
                                            <div className={style.button}><div><input type="button" value="Submit"/></div></div>
                                        </div>
                                        </div>
    </div>
  )
}

export default Registraction