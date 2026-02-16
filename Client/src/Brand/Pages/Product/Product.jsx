import React from 'react'
import style from './Product.module.css'
const Product = () => {
  return (
    <div>
        <div className={style.main}>
                                                            <div className={style.head}>
                                                         <div className={style.heading}><h1>PRODUCT DETAILS</h1></div>
                                                            <div>Name</div>
                                                            <div><input type="text" className={style.sub}/></div>
                                                                
                                                            <div>Details</div>
                                                            <div><input type="text" className={style.sub}/></div>
                                                            <div>Amount</div>
                                                            <div><input type="text" className={style.sub}/></div>
                                                            <div>Image</div>
                                                            <div><input type="text" className={style.sub}/></div>
                                                            <div>Category</div>
                                                            <div><select className={style.select}>
                                                                    <option>...select..</option>
                                                                     </select></div>
                                                            <div>SubCategory</div>
                                                            <div><select className={style.select}>
                                                                <option>...select..</option>
                                                                </select></div>
                                                            <div className={style.button}><div><input type="button" value="Submit"/></div></div>
                                                        </div>
                                                        </div>
    </div>
  )
}

export default Product