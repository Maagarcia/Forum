import React from "react";
import styles from "./containerTopicos.module.css";
import ListaTopicos from "../listaTopicos/ListaTopicos.jsx";
const ContainerTopicos = ({topicos, online}) => {
  return (
    <div>
      <section className={styles.container}>
        <header className={styles.cabeçalho}>
          <p>Topicos disponiveis:{topicos.length}</p>
          <p>Usuarios online:{online}</p>
        </header>
        <object>
            <ListaTopicos topicos={topicos}/>
        </object>
      </section>
    </div>
  );
};

export default ContainerTopicos;
