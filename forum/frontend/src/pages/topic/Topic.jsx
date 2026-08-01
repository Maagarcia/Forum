import React from "react";
import styles from "./Topic.module.css";
import axios from "axios";

import { useParams } from "react-router-dom";

const Topic = () => {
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
          
          <h1>{topicInfos.data.nome}</h1>
        </>
      )}
      <p>{hash}</p>
      <button onClick={() => console.log(topicInfos)}>
        verificar infos sobre o topico escolhido
      </button>
    </div>
  );
};

export default Topic;
