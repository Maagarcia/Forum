import React from "react";
import styles from "./Cadastro.module.css";
import FormCadastro from "../../components/formCadastro/FormCadastro";
import axios from 'axios'
const Cadastro = () => {
    const URL= 'http://localhost:3000/'
    const [cadastro, setCadastro] = React.useState({
        nome:'',
        email:'',
        senha:''
    })

    const cadastrar = async(cadastro)=>{
        console.log(cadastro);
        try {
            const response = await axios.post(`${URL}post`,cadastro)
            if(!response){
                throw new Error("erro ao criar cadastro")
            }else{
                
            }
            
        } catch (Error) {
            console.log(Error);
            
        }
        setCadastro({
            nome:'',
            senha:'',
            email:''
        })
        
    }
  return (
    <div className={styles.container}>
      <h1>CampoChan</h1>
    <FormCadastro
        cadastro={cadastro}
        setCadastro={setCadastro}
        cadastrar={cadastrar}
    />
    </div>
  );
};

export default Cadastro;
