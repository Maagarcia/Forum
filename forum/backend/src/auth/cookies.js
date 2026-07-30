import { configDotenv } from "dotenv";
configDotenv()
const setAuthCookie = (res, token)=>{
    console.log('teste');
    
    const isProduction = process.env.NODE_ENV === "production";
    res.setCookie("session", token, {
    httpOnly: true, // Inacessível via JavaScript
    secure: isProduction,
    sameSite: isProduction ? "none": "lax", // HTTPS apenas em produção
    path: "/", // Disponível em toda a aplicação
    maxAge: 60 * 60 * 24, // 24 horas em segundos
  });
// res.send("shdhashda")
}

export default setAuthCookie