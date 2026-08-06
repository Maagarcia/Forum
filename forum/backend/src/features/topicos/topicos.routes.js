import Controller from './topicos.controller.js';
import TopicosRepository from './topicos.repository.js';
import Service from './topicos.service.js';
import UsuariosRepository from '../usuarios/usuarios.repository.js';

export default async function TopicosRoutes(app) {
    const usuarioRepository = new UsuariosRepository()


    const repository = new TopicosRepository()
    const service = new Service(repository, usuarioRepository)
    const controller = new Controller(service)
    
    app.get('/', async (req, res) => {
        return controller.listar(req, res)
    })

    app.post('/', async (req,res)=>{     
    return controller.create(req,res)
    })

    app.get('/hash/:hash', async (req,res)=>{
    return controller.findByHash(req,res)
    })

    app.get('/:id_topico', async (req,res)=>{
    return controller.findById(req,res)
    })
}
