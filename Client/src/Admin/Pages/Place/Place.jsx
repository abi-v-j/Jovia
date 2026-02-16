import React from 'react'
import style from './Place.module.css'
const Place = () => {
  return (
    <div>
        <div className={style.main}>
                                    <div className={style.head}>
                                 <div className={style.heading}><h1>PLACE</h1></div>
                                    <div>DISTRICT</div>
                                    <div>
                                        <select className={style.select}>
                                            <option>...select..</option>
                                            </select>
                                            </div>
                                    <div>PLACE</div>
                                    <div><input type="text" className={style.place}/></div>
                                    <div className={style.button}><div><input type="button" value="Submit"/></div></div>
                                </div>
                                </div>
    </div>
  )
}

export default Place