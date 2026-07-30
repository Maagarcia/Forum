import React from "react";
import styles from './FormLogin.module.css'
import { useNavigate } from "react-router-dom";
const FormLogin = ({fetchLogin, login, setLogin}) => {
    const navigate = useNavigate()
  return (
    <div>
      <form
        action=""
        className={styles.inputs}
        onSubmit={(e) => {
          e.preventDefault();
          fetchLogin();
        }}
      >
        <input
          type="text"
          onChange={(e) => setLogin({ ...login, email: e.target.value })}
          value={login.email}
          placeholder="email"
        
          name=""
          id=""
        />
        <input
          type="text"
          onChange={(e) => setLogin({ ...login, senha: e.target.value })}
          placeholder="senha"
          value={login.senha}
          name=""
          id=""
        />
        <button type="submit">login</button>
        <button type="submit"
            onClick={()=>navigate('/cadastro')}
        >cadastrar</button>
      </form>
    </div>
  );
};

export default FormLogin;
