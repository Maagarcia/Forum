import React from 'react'
import styles from './HeaderChat.module.css'
const HeaderChat = ({topicInfos}) => {
  return (
    <div>
      <h1>{topicInfos.data.nome}</h1>
      <i>#{topicInfos.data.hash}</i>
      <h2>{topicInfos.data.id_topico}</h2>
      <h2>topico por: {topicInfos.data.usuario_nome}</h2>
    </div>
  )
}

export default HeaderChat