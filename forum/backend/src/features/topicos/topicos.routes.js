import Controller from './topicos.controller.js';
import Repository from './topicos.repository.js';
import Service from './topicos.service.js';

export default async function TopicosRoutes(app) {
    const repository = new Repository()
    const service = new Service(repository)
    const controller = new Controller(service)
    
    app.get('/topicos', async (req, res) => {
        return controller.listar(req, res)
    })
}
