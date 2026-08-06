class MensagensController {
    constructor(service) {
        this.service = service
    }

    async listar(req, res) {
        // Deixamos o erro subir para o Error Handler Global resolver de forma limpa
        const response = await this.service.listar()
        return res.send({ status: 'OK', data: response })
    }

    async findByTopicId(req, res){
    const response = await this.service.findByTopicId(req);
    return response;
    }

    async create(req, res){
        
        const response = await this.service.create(req);
    return response;
    }
}

export default MensagensController

