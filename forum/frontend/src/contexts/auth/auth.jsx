import { createContext } from "react";

import React from "react";

import axios from "axios";


export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

      const url = import.meta.env.VITE_URL

    const [userInfos, setUserInfos] = React.useState(null)

    const [carregando, setCarregando] = React.useState(true)
  const fetchUsuario = async () => {
    try {
      // const response = await axios.get("http://localhost:3000/usuarios/me", {
      //   withCredentials: true,
      // });
      const response = await axios.get(`${url}/usuarios/me`, {
        withCredentials: true,
      });
    if(!response){
      throw new Error()
    }  
      console.log(response.data, 'response');
      setUserInfos(response);
    } catch (error) {
      setUserInfos(null)
    }
    finally{
      setCarregando(false)
      
    }
    
  };

  const logout =async()=>{
    const response = await axios.get("http://localhost:3000/usuarios/logout", {withCredentials:true})
    console.log('fechando as informações do usuario');
    setUserInfos(null)
  }

  return <AuthContext.Provider value={{userInfos, setUserInfos, logout, fetchUsuario, carregando}}>{children}</AuthContext.Provider>;
};
