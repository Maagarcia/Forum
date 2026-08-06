import MensagensController from './mensagens.controller.js';
import MensagensRepository from './mensagens.repository.js';
import MensagensService from './mensagens.service.js';
import UsuariosRepository from '../usuarios/usuarios.repository.js';
import TopicosRepository from '../topicos/topicos.repository.js';

export default async function MensagensRoutes(app) {
    const usuariosRepository =  new UsuariosRepository()
    const topicosRepository = new TopicosRepository()


    const repository = new MensagensRepository()
    const service = new MensagensService(repository, usuariosRepository, topicosRepository)
    const controller = new MensagensController(service)
    
    app.get('/', async (req, res) => {
        return controller.listar(req, res)
    })

    app.get('/topico/:id_topico', async (req,res)=>{
    return controller.findByTopicId(req,res)
    })

    app.post('/mensagem/:id_topico', async (req,res)=>{
    return controller.create(req,res)
    })
}
