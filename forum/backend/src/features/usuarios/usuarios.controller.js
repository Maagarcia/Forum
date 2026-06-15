import { AppError } from '../../errors/AppError.js'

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
}

export default UsuariosController
