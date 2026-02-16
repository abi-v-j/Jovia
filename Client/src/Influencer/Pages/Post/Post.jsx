import React from 'react'
import style from './Post.module.css'
const Post = () => {
  return (
    <div  className={style.main}>
        <div className={style.head}>
            <div className={style.heading}><h1>POST</h1></div>
            <div className={style.g}>
        <div className={style.n}>TITLE</div>
             <div><input type="text" className={style.sub}/></div>
        <div className={style.n}>DESCRIPTION</div>
            <div><input type="text" className={style.sub1}/></div>
        <div className={style.n}>IMAGE</div>
            <div><input type="file" className={style.sub}/></div>
            </div>
        <div className={style.button}><div><input type="button" value="Submit"/></div></div>
    </div>
    </div>
  )
}

export default Post