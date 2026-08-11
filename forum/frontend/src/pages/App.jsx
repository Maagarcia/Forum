import React from "react";
import styles from "./App.module.css";
import FormLogin from "../components/FormLogin";
import axios from 'axios'
import { useNavigate } from "react-router-dom";

import { useContext } from "react";
import { AuthContext } from "../contexts/auth/auth";
import { WebSocketContext } from "../contexts/websocket/websocket";


const App = () => {

  const url = import.meta.env.VITE_URL

  const navigate = useNavigate()

  const {userInfos, logout} = useContext(AuthContext)

  const {closeSocket} = useContext(WebSocketContext)

  const [login, setLogin] = React.useState({
    email:'',
    senha:''
  })



  React.useEffect(()=>{
    logout()
    closeSocket()
  },[])

  const fetchLogin = async(e)=>{
    console.log(login);
    try {
      const response = await axios.post(`${url}/usuarios/login`,login,
        {
          withCredentials:true
        }
      )
      if(!response){
        throw new Error()
      }
      else{
        // navigate('/dashboard')
      }
      console.log(response) 
    } catch (error) {
      
    }
    
  }
  return (
    <div className={styles.container}>
      <h1>campo chan</h1>
      <p>{url}</p>
      <button onClick={()=>console.log(userInfos)
      }>mostrar infos do usuario</button>
      <FormLogin
        fetchLogin={fetchLogin}
        login={login}
        setLogin={setLogin}
      />
    </div>
  );
};

export default App;
