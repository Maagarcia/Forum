import { AppError } from '../../errors/AppError.js'
import { PostError } from './usuarios.errors.js'


class UsuariosService {
    constructor(repository) {
        this.repository = repository
    }

    async listar() {
        const response = await this.repository.listar()
        if (!response || response.length === 0) {
            // Boa prática: usando o AppError customizado que você criou!
            throw new AppError("Nenhuma tarefa encontrada", 444)
        }
        return response
    }

    async post(req){
        const { email, senha, nome } = req.body
        console.log(email, senha, nome)
        if(!email | !senha | !nome){
            throw new PostError() 
        }
        const response = await this.repository.post(email,senha,nome)
        return response
    }
}

export default UsuariosService
