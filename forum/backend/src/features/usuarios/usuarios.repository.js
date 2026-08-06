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

  async findByEmail(email){
    const response = await database.query(`
      SELECT * FROM usuarios WHERE email = $1
      `,[email])
      // console.log(response)
      return response.rows
  }

  async findById(id){
    // console.log("procurando o caba pelo Id do usuario");
    
    const response = await database.query(`
      SELECT * FROM usuarios WHERE id_usuario = $1`
    ,[id])
    return response.rows
  }
}

export default UsuariosRepository