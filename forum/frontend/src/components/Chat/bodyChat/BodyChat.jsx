import React from 'react'
import styles from './BodyChat.module.css'
const BodyChat = ({mensagens}) => {
  return (
    <div>
      <h2>corpo do chat</h2>
      <button onClick={()=>console.log(mensagens)}>visualisar mensagens</button>
    </div>
  )
}

export default BodyChat