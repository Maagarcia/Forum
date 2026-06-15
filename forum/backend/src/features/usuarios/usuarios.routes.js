import UsuariosController from "./usuarios.controller.js";
import UsuariosRepository from "./usuarios.repository.js";
import UsuariosService from "./usuarios.service.js";

export default async function UsuarioRoutes(app) {
    const repository = new UsuariosRepository()
    const service = new UsuariosService(repository)
    const controller = new UsuariosController(service)
    
    app.get('/usuarios', async (req, res) => {
        return controller.listar(req, res)
    })

    app.post('/post', async (req,res)=>{
    return controller.post(req,res)
    })
}
