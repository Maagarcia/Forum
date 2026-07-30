import { AppError } from "../../errors/AppError.js";

export class PostError extends AppError {
    constructor() {
        super('Erro de validação de dados')
        this.statusCode = 400
    }
}

export class NotFound extends AppError{
    constructor(message='Response nao encontrada'){
        super(message)
        this.statusCode = 404
    }
}