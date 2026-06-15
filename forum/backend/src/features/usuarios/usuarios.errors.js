import { AppError } from "../../errors/AppError.js";

export class PostError extends AppError {
    constructor() {
        super('Erro de validação de dados')
        this.statusCode = 400
    }
}