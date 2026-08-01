import React from "react";
import styles from "./objTopico.module.css";
import dayjs from "dayjs";
import "dayjs/locale/pt-br.js";
import { useNavigate } from "react-router-dom";
const ObjTopico = ({ topico }) => {
  const data_criacao = dayjs(topico["data-criacao"]).format(
    "DD/MM/YYYY -  HH:mm",
  );
  const navigate = useNavigate()
  return (
    <div>
      <section className={styles.container} onClick={()=>navigate(`${topico.hash}`)}>
        <h3>nome: {topico.nome}</h3>
        <p>criador: {topico.nome_usuario}</p>
        {topico.descricao ? (
          <>
            <p>descricao: {topico.descricao}</p>
          </>
        ) : (
          <>
            <i>topico sem descricao</i>
          </>
        )}
        {/* <p>descrição: {topico.descricao?topico.descricao: 'topico sem descricao'}</p> */}
        <p>criado em: {data_criacao}</p>
      </section>
    </div>
  );
};

export default ObjTopico;
