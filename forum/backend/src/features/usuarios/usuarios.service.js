import { AppError } from '../../errors/AppError.js'
import { PostError, NotFound } from './usuarios.errors.js'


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

    async login(req){
        const { email, senha } = req.body
        console.log(email,senha)
        if(!email || !senha){
            throw new PostError()
        }
        const response =  await this.repository.findByEmail(email)
        console.log(response)
        // console.log(response[0].senha)
        if(!response || response.length == 0){
            throw new NotFound("Email não vinculado")
        }
        if(response[0]?.senha != senha){
            throw new NotFound("Senha errada")
        }
        return response
    }

    async findById(id){
        const response = await this.repository.findById(id)
        return response
    }
}

export default UsuariosService
