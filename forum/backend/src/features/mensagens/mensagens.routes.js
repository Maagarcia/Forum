import MensagensController from './mensagens.controller.js';
import MensagensRepository from './mensagens.repository.js';
import MensagensService from './mensagens.service.js';

export default async function MensagensRoutes(app) {
    const repository = new MensagensRepository()
    const service = new MensagensService(repository)
    const controller = new MensagensController(service)
    
    app.get('/', async (req, res) => {
        return controller.listar(req, res)
    })

    app.get('/topico/:id_topico', async (req,res)=>{
    return controller.findByTopicId(req,res)
    })
}
