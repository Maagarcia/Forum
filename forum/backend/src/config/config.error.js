import {AppError} from '../errors/AppError.js'

export class ConnectionError extends AppError {
    constructor(message, statusCode = 400) {
        super(message)
        this.statusCode = statusCode
    }
}