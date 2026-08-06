import React from 'react'
import styles from './FormChat.module.css'
const FormChat = ({submitMessage}) => {
  return (
    <div>
      <input type="text" placeholder='O chat ficará aqui'/>
      <button onClick={submitMessage}>enviar</button>
    </div>
  )
}

export default FormChat