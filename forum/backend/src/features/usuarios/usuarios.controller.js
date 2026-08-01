import { AppError } from '../../errors/AppError.js'
import setAuthCookie from '../../auth/cookies.js'
import { createToken,verifyToken } from '../../auth/token.js'
import { NotFound } from './usuarios.errors.js';

const clients = new Map()
    const { JWT_SECRET } = process.env;

//     const setAuthCookie = (res, token)=>{
//     console.log('teste');
    
//     const isProduction = process.env.NODE_ENV === "production";
//     res.setCookie("session", token, {
//     httpOnly: true, // Inacessível via JavaScript
//     secure: isProduction,
//     sameSite: isProduction ? "none": "lax", // HTTPS apenas em produção
//     path: "/", // Disponível em toda a aplicação
//     maxAge: 60 * 60 * 24, // 24 horas em segundos
//   })};


class UsuariosController {
    constructor(service) {
        this.service = service
    }

    async listar(req, res) {
        // Deixamos o erro subir para o Error Handler Global resolver de forma limpa
        const response = await this.service.listar()
        return res.send({ status: 'OK', data: response })
    }

    async post(req,res){
        const response = await this.service.post(req)
        return res.send({ status: 'OK', data: response })
    }

    async login(req,res){
        // console.log(req.body); 
        const response = await this.service.login(req)
        // console.log(response, 'controller');
        const token = createToken(response[0]?.id_usuario,JWT_SECRET)
        // console.log(token,'token gerado')
        // const verify = verifyToken(token, JWT_SECRET)
        // console.log(verify,'token verificado')
        await setAuthCookie(res, token)
        
        return res.status(201).send(response)
    }

    async me(req,res){
        const cookie = req.cookies?.["session"]
        const tokenDecripted = verifyToken(cookie, JWT_SECRET)

        const response = await this.service.findById(tokenDecripted)
        if(!response){
            throw new NotFound("usuario nao encontrado")
        }
        
        return res.send({status: "OK", data: response})
    }
}

export default UsuariosController
