import { AppError } from '../../errors/AppError.js'

class TarefaService {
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
}

export default TarefaService
