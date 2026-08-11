import React from "react";
import styles from "./Dashboard.module.css";
import { useEffectEvent } from "react";
import axios from "axios";
import ContainerTopicos from "../../components/Topicos/containerTopicos/ContainerTopicos.jsx";
import { useRef } from "react";
import FormTopicos from "../../components/Topicos/formTopicos/formTopicos.jsx";

import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../contexts/auth/auth.jsx";
import { WebSocketContext } from "../../contexts/websocket/websocket.jsx";


const Dashboard = () => {

  const {userInfos, fetchUsuario} = useContext(AuthContext)

  const navigate =  useNavigate()

  const {wsRef,topicos, setTopicos, log, online} = useContext(WebSocketContext)

  const [form, setForm] = React.useState({
    id_usuario:'',
    nome:'',
    descricao:''
  })
  React.useEffect(() => {
    fetchTopicos();
    fetchUsuario()
  }, []);

  React.useEffect(()=>{
    if(!userInfos) return
    setFormInsertIdUsuario() 
  },[userInfos])

  // React.useEffect(()=>{
  //   if(!userInfos.data) return
  //   setForm({...form, id_usuario:userInfos.data[0].id_usuario})
  // },[userInfos])

  // const [topicos, setTopicos] = React.useState([]);

  // const wsRef = useRef(null)
  
  const submitTopico = async() => {
    // console.log(form);
    // console.log(userInfos.data[0].id_usuario);
    if(!form.nome|| form.nome == ""){
      alert("nome é necessário")
      return
    }
    console.log("submitando forms");
    
    // const response = await axios.post(`http://localhost:3000/topicos`,form)
    const response = await axios.post(`http://localhost:3000/topicos`,form)

    // console.log(response);
    
    if(!response){
      console.log('erro na publicação de novo tópico');
      
    }
    setForm({
      ...form,
      nome:'',
      descricao:''
    })
  }

    const setFormInsertIdUsuario =async()=>{
      setForm({...form, id_usuario: userInfos.data[0].id_usuario})
    }
    const fetchTopicos = async () => {
      const response = await axios.get("http://localhost:3000/topicos");
      setTopicos(response.data.data)
      
    };
      
  return (
    <div>
      <div className={styles.page}>
        <div className={styles.container}>
          <h1>Bem vindo</h1>
          {/* <p>{userInfos.data[0].id_usuario}</p> */}
                <button onClick={()=>console.log(userInfos)
      }>mostrar infos do usuario</button>

          <button onClick={()=>console.log(topicos)}>mostrar dados</button>
    <div>
          
          <FormTopicos 
          setForm={setForm}
          form={form}
          submitTopico={submitTopico}
          />
            <ContainerTopicos topicos={topicos} online={online} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
