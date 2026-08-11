import pgk from 'pg' 
import dotenv from 'dotenv'

import { ConnectionError } from './config.error.js'

dotenv.config()

const { Pool } = pgk

class database {
    constructor() {
        this.Pool = new Pool({
            // host: process.env.DB_HOST,
            // database:  process.env.DB_NAME,
            // port: process.env.DB_PORT,
            // user:  process.env.DB_USER,
            // password: process.env.DB_PASSWORD,
            connectionString: process.env.CONNECTION_STRING
        })
    }

    async connection(){
     const connection = await this.Pool.connect()
        if(!connection){
            throw new ConnectionError('Erro ao se conectar com o banco de dados')
        }
        console.log(`Banco de dados '${process.env.DB_NAME}' conectado!`)
    }

    async query(text,params){
        return this.Pool.query(text,params)
    }
}

export default new database()