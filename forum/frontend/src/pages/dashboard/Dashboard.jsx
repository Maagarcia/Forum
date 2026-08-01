import React from "react";
import styles from "./Dashboard.module.css";
import { useEffectEvent } from "react";
import axios from "axios";
import ContainerTopicos from "../../components/Topicos/containerTopicos/ContainerTopicos.jsx";
import { useRef } from "react";
import FormTopicos from "../../components/Topicos/formTopicos/formTopicos.jsx";

const Dashboard = () => {
  const [dados, setDados] = React.useState(null);

  const [form, setForm] = React.useState({
    id_usuario:'',
    nome:'',
    descricao:''
  })
  React.useEffect(() => {
    fetchUsuario()
    fetchTopicos();
  }, []);

  React.useEffect(()=>{
    openSocket()
  },[dados])

  const [topicos, setTopicos] = React.useState([]);

  const wsRef = useRef(null)

  const fetchUsuario = async () => {
    const response = await axios.get("http://localhost:3000/usuarios/me", {
      withCredentials: true,
    });
    setDados(response);
    
    return
    
  };
  
  const submitTopico = async() => {
    console.log(form);
    
    if(!form.nome|| form.nome == ""){
      alert("nome é necessário")
      return
    }
    console.log("submitando forms");
    
    const response = await axios.post(`http://localhost:3000/topicos`,form)

    if(!response){
      console.log('erro na publicação de novo tópico');
      
    }
    setForm({
      nome:'',
      descricao:''
    })
  }
  
  // const cronologicalOrden=async()=>{
    //   await fetchUsuario().then(()=>openSocket())
    
    // }
    
    const fetchTopicos = async () => {
      const response = await axios.get("http://localhost:3000/topicos");
      // console.log(dados.data.data[0].id_usuario);
      setTopicos(response.data.data);
    };
    
    const openSocket = async()=>{
      if(!dados)return
      setForm({...form, id_usuario:dados.data.data[0].id_usuario})
      console.log('inicando a abertura do tunel');
      const ws = new WebSocket(`ws://localhost:3000/${dados.data.data[0].id_usuario}`)
    wsRef.current = ws

    ws.onopen=()=>{
      console.log('conexao aberta');
      
    }
    ws.onmessage=async(event)=>{
      console.log(JSON.parse(event.data))
      
      const{type, payload} = JSON.parse(event.data)
      if(type == 'novo-topico'){
        setTopicos(prev => [payload[0],...prev])
      };
      
    }

    ws.onclose=()=>{
      console.log('conexãp fechada');
      
    }
  }

  
  return (
    <div>
      <div className={styles.page}>
        <div className={styles.container}>
          <h1>Bem vindo</h1>

          <button onClick={() => console.log(form)}>mostrar dados</button>
          <div>
          <FormTopicos 
          setForm={setForm}
          form={form}
          submitTopico={submitTopico}
          />
            <ContainerTopicos topicos={topicos} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
