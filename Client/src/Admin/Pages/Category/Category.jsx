import React, { useState } from 'react'
import style from './Category.module.css'
import axios from 'axios'
const Category = () => {
const [value, setvalue] = useState('');
const handleSave = () => {
  const formData = new FormData();
  formData.append('category_name',value);
  axios.post('http://127.0.0.1:8000/Category/', formData)
  .then(res => {
        console.log(res);
        
        alert(res.data.msg)
        setValue('');
      })
      .catch(console.error);
}
  return (
 <>
        <div className={style.main}>
                    <div className={style.head}>
                 <div className={style.heading}><h1>CATEGORY</h1></div>
                    <div>CATEGORY</div>
                    <div><input placeholder="Enter category"  onChange={e => setvalue(e.target.value)}/></div>
                    <div className={style.button}><div><input onClick={handleSave} type="button" value="Submit"/></div></div>
                </div>
                </div>
                </>
  )
}

export default Category