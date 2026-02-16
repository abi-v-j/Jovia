import React from 'react'
import style from './Subcategory.module.css'
const Subcategory = () => {
  return (
    <div>
        <div className={style.main}>
                            <div className={style.head}>
                         <div className={style.heading}><h1>SUBCATEGORY</h1></div>
                            <div>CATEGORY</div>
                            <div>
                                <select className={style.select}>
                                    <option>...select..</option>
                                    </select>
                                    </div>
                            <div>SUBCATEGORY</div>
                            <div><input type="text" className={style.sub}/></div>
                            <div className={style.button}><div><input type="button" value="Submit"/></div></div>
                        </div>
                        </div>
    </div>
  )
}

export default Subcategory