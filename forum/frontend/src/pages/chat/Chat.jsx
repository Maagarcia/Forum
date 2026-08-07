import React from "react";
import styles from "./Chat.module.css";
import axios from "axios";
import HeaderChat from "../../components/Chat/headerChat/HeaderChat";
import BodyChat from "../../components/Chat/bodyChat/BodyChat";
import FormChat from "../../components/Chat/formChat/FormChat";

import { useParams } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../contexts/auth/auth";
import { WebSocketContext } from "../../contexts/websocket/websocket";

const Chat = () => {
  const { hash } = useParams();

  
  const [user, setUser] = React.useState(null);
  const { userInfos } = useContext(AuthContext);
  const [mensagemForm, setMensagemForm] = React.useState(null);
  // const [historico, setHistorico] = React.useState(null)
  
  const { mensagens, setMensagens, wsRef } = useContext(WebSocketContext);
  const [topicInfos, setTopicInfos] = React.useState(null);
  React.useEffect(()=>{
    if(!topicInfos || wsRef.current.readyState !== WebSocket.OPEN) return
    console.log('entrando no topico, agora notificando');
    
    wsRef.current.send(JSON.stringify({type: "usuario-entrou-topico", payload: {id_topico: topicInfos.data.id_topico}}))
    
    return ()=>{
      if(!topicInfos || wsRef.current.readyState !== WebSocket.OPEN) return
      wsRef.current.send(JSON.stringify({type: "usuario-saiu-topico", payload: {id_topico: topicInfos.data.id_topico}}))

    }
  },[topicInfos])

  React.useEffect(() => {
    fetchTopico();
  }, []);

  React.useEffect(() => {
    fetchHistorio();
  }, [topicInfos]);

  const fetchTopico = async () => {
    const response = await axios.get(
      `http://localhost:3000/topicos/hash/${hash}`,
    );
    setTopicInfos(response);
    console.log(response);
  };

  const fetchHistorio = async () => {
    if (!topicInfos) return;
    const response = await axios.get(
      `http://localhost:3000/mensagens/topico/${topicInfos.data.id_topico}`,
    );
    if (!response) return;
    // setMensagens(response);
    // console.log(`http://localhost:3000/mensagens/topico/${topicInfos.data.id_topico}`);

    // console.log(response, 'ese é o response');
  };

  const submitMessage = async () => {
    console.log("submit message");
  };
  return (
    <div>
      {!topicInfos ? (
        <>
          <h1>Carregando...</h1>
        </>
      ) : (
        <>
          <HeaderChat topicInfos={topicInfos} />
          <BodyChat mensagens={mensagens} />
          <FormChat submitMessage={submitMessage} mensagemForm={mensagemForm} />
        </>
      )}
      <p>{hash}</p>
      <button onClick={() => console.log(topicInfos)}>
        verificar infos sobre o topico escolhido
      </button>
    </div>
  );
};

export default Chat;
