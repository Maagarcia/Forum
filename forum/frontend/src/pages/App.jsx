import React from "react";
import styles from "./App.module.css";
import FormLogin from "../components/FormLogin";
import axios from 'axios'
import { useNavigate } from "react-router-dom";
const App = () => {

  const navigate = useNavigate()

  const [login, setLogin] = React.useState({
    email:'',
    senha:''
  })

  const fetchLogin = async(e)=>{
    console.log(login);
    try {
      const response = await axios.post('http://localhost:3000/usuarios/login',login,
        {
          withCredentials:true
        }
      )
      if(!response){
        throw new Error()
      }
      else{
        navigate('/dashboard')
      }
      console.log(response) 
    } catch (error) {
      
    }
    
  }
  return (
    <div className={styles.container}>
      <h1>campo chan</h1>
      <FormLogin
        fetchLogin={fetchLogin}
        login={login}
        setLogin={setLogin}
      />
    </div>
  );
};

export default App;
