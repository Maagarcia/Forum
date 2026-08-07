import { createContext, useRef } from "react";
import { useContext } from "react";
import { AuthContext } from "../auth/auth";
import React from "react";

export const WebSocketContext = createContext();

export const WebSocketProvider = ({ children }) => {
  const { userInfos, setUserInfos } = useContext(AuthContext);

  const [topicos, setTopicos] = React.useState([]);

  const [mensagens, setMensagens] = React.useState([]);

  const [online, setOnline] = React.useState([]);

  const [join, setJoin] = React.useState([])

  const wsRef = useRef(null);

  const log = () => {
    console.log("teste");
  };

  const closeSocket = () => {
    console.log("fechando conexão");
    if (wsRef.current) {
      wsRef.current.onclose = null; // evita logs desnecessários ao fechar manualmente
      wsRef.current.close();
      wsRef.current = null;
    }
  };
  React.useEffect(() => {
    if (!userInfos) return;
    let cancelado = false
    console.log("inicando a abertura do tunel");
    const ws = new WebSocket(
      `ws://localhost:3000/${userInfos.data[0].id_usuario}`,
    );
    wsRef.current = ws;

    ws.onopen = () => {
      if(cancelado) return
      console.log("conexao aberta");
    };
    ws.onmessage = async (event) => {
      if (cancelado) return
      console.log(JSON.parse(event.data));

      const { type, payload } = JSON.parse(event.data);
      switch (type) {
        case "novo-topico":
          setTopicos((p) => [payload[0], ...p]);
          break;
        case "nova-mensagem":
          setMensagens((p) => [...p, payload[0]]);
          break;
        case "usuario-online":
          setOnline(payload.ids);

        case 'usuario-entrou-topico':
          setJoin((p)=> [payload,...p])
      }
    };

    ws.onclose = () =>{
      console.log('conexão fechada');
      
    };
    return () => {
      
      cancelado = true
      if(ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING){
        ws.close()
      }
    }
  }, [userInfos]);

  return (
    <WebSocketContext.Provider
      value={{ mensagens, topicos, wsRef, online, setTopicos, log, closeSocket }}
    >
      {children}
    </WebSocketContext.Provider>
  );
};
