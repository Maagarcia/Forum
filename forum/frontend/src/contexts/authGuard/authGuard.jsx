import { useContext, useEffect } from "react";
import { AuthContext } from "../auth/auth";
import { useNavigate } from "react-router-dom";

export default function AuthGuard({ children }) {
  const { userInfos, carregando } = useContext(AuthContext)
  const navigate = useNavigate() // funciona aqui pois está dentro do RouterProvider

  useEffect(() => {
    if (carregando) return // espera terminar de verificar o cookie
    if (!userInfos) {
      navigate('/login') // redireciona se não há sessão
    }
  }, [userInfos, carregando])

//   if (carregando) return <div>carregando...</div>
  if (!userInfos) return null // evita flash do conteúdo antes de redirecionar

  return children
}