import { Card } from '@mui/material'
import React from 'react'
import style from './Dashboard.module.css'
const Dashboard = () => {
  return (
    <div className={style.h}>
    <div className={style.main}>
      <Card></Card>
 </div>
      <div className={style.main1}><Card></Card></div>
       
     </div>
  )
}

export default Dashboard