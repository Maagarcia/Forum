import React from 'react'
import styles from './FormCadastro.module.css'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
const FormCadastro = ({cadastro, setCadastro, cadastrar}) => {
    const navigate = useNavigate()
  return (
    <div>
      <form
        action=""
        className={styles.inputs}
        onSubmit={(e) => {
          e.preventDefault();
          cadastrar(cadastro);
        }}
      >
        <input
          type="text"
          onChange={(e) => setCadastro({ ...cadastro, nome: e.target.value })}
          value={cadastro.nome}
          placeholder="nome"
          autoFocus
          name=""
          id=""
        />
        <input
          type="text"
          onChange={(e) => setCadastro({ ...cadastro, email: e.target.value })}
          value={cadastro.email}
          placeholder="email"
          name=""
          id=""
        />
        <input
          type="text"
          onChange={(e) => setCadastro({ ...cadastro, senha: e.target.value })}
          placeholder="senha"
          value={cadastro.senha}
          name=""
          id=""
        />
            <button type='submit'>cadastrar</button>
            <Link to={'/'}>ja possi uma conta?</Link>
      </form>
    </div>
  );
}

export default FormCadastro