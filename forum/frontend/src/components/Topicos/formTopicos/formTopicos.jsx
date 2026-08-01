import React from "react";
import styles from "./formTopicos.module.css";

const FormTopicos = ({ form, setForm, submitTopico }) => {
  return (
    <div>
      <input
        onChange={(e) => setForm({ ...form, nome: e.target.value })}
        type="text"
        value={form.nome}
        placeholder="Insira um nome"
      />
      <input onChange={(e) => setForm({...form, descricao: e.target.value})} type="text"
      placeholder="Insira uma descrição" 
      value={form.descricao}/>
      <button onClick={()=>submitTopico()}>postar topico</button>
    </div>
  );
};

export default FormTopicos;
