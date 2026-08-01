import React from "react";
import styles from "./Chat.module.css";
import axios from "axios";
import HeaderChat from "../../components/Chat/headerChat/HeaderChat";
import BodyChat from "../../components/Chat/bodyChat/BodyChat";
import FormChat from "../../components/Chat/formChat/FormChat";

import { useParams } from "react-router-dom";

const Chat = () => {
  const { hash } = useParams();

  React.useEffect(() => {
    fetchTopico();
  }, []);
  const [topicInfos, setTopicInfos] = React.useState(null);

  const fetchTopico = async () => {
    const response = await axios.get(
      `http://localhost:3000/topicos/hash/${hash}`,
    );
    setTopicInfos(response);
    console.log(response);
  };
  return (
    <div>
      {!topicInfos ? (
        <>
          <h1>Carregando...</h1>
        </>
      ) : (
        <>
          <HeaderChat
          topicInfos={topicInfos}
          />
          <BodyChat/>
          <FormChat/>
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
