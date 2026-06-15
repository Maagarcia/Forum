import database from "../../config/config.js";

class UsuariosRepository {
  async listar() {
    const response = await database.query(`SELECT * FROM usuarios`)
    return response.rows
  }

  async post(email, senha, nome){
    const response = await database.query(`INSERT INTO usuarios (email, senha, nome) VALUES ($1, $2, $3) RETURNING id_usuario, email, nome, senha`,[email, senha, nome])
    return response
  }
}

export default UsuariosRepository