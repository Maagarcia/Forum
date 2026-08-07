import { configDotenv } from "dotenv";
configDotenv()
export const setAuthCookie = (res, token)=>{
    const isProduction = process.env.NODE_ENV === "production";
    res.setCookie("session", token, {
    httpOnly: true, // Inacessível via JavaScript
    secure: isProduction,
    sameSite: isProduction ? "none": "lax", // HTTPS apenas em produção
    path: "/", // Disponível em toda a aplicação
    maxAge: 60 * 60 * 24, // 24 horas em segundos
  });
}

export const clearAuthCookie = (res)=>{
  // console.log('entrando na função de limpar cookie');
  const isProduction = process.env.NODE_ENV === "production";
  res.clearCookie("session",{
    path: '/',
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none": "lax", // HTTPS apenas em produção
    //maxAge: 60 * 60 * 24, // 24 horas em segundo
  })
}


