import React from 'react'
import styles from './listaTopicos.module.css'
import ObjTopico from '../objTopico/ObjTopico.jsx'
const ListaTopicos = ({topicos}) => {
  return (
    <div>
      <section className={styles.container}>
            {topicos.map((topico)=>(
                <div key={topico.id_topico}>
                <ObjTopico topico={topico}/>
                </div>
            ))}
      </section>
    </div>
  )
}

export default ListaTopicos