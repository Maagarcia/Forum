import React from 'react'
import styles from './Dashboard.module.css'
import { useEffectEvent } from 'react'
import axios from 'axios'
const Dashboard = () => {
    React.useEffect(()=>{
        fetchUsuario()
  },[])

  const fetchUsuario = async()=>{
    const response = await axios.get("http://localhost:3000/me",{
        withCredentials:true
    })
    console.log(response);
    
  }
  return (
    <div>
      <div className={styles.container}>
        <h1>Bem vindo</h1>

      </div>
    </div>
  )
}

export default Dashboard