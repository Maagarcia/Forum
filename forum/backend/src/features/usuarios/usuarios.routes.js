import UsuariosController from "./usuarios.controller.js";
import UsuariosRepository from "./usuarios.repository.js";
import UsuariosService from "./usuarios.service.js";

export default async function UsuarioRoutes(app) {
    const repository = new UsuariosRepository()
    const service = new UsuariosService(repository)
    const controller = new UsuariosController(service)
    
    app.get('/', async (req, res) => {
        return controller.listar(req, res)
    })

    app.post('/post', async (req,res)=>{
    return controller.post(req,res)
    })

    app.post('/login', async (req,res)=>{
    return controller.login(req,res)
    })

    app.get('/me', async (req,res)=>{
    return controller.me(req,res)
    })
    
    app.get('/logout', async (req,res)=>{
    return controller.logout(req,res)
    })
}
