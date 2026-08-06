import database from '../../config/config.js'

class MensagensRepository {
    async listar() {
        return (await database.query(`select m.id_mensagem, m.id_usuario, m.id_topico, m.mensagem, t.nome, u.nome as usuario_nome, m."date"  from mensagens m  inner join topicos t on t.id_topico = m.id_topico inner join usuarios u on m.id_usuario = u.id_usuario`)).rows
  }

  async findByTopicId(id_topico){
  const response = await database.query(`
  select m.id_mensagem, m.id_usuario, m.id_topico,m.mensagem, t.nome, u.nome as usuario_nome, m."date"  from mensagens m  inner join topicos t on t.id_topico = m.id_topico inner join usuarios u on m.id_usuario = u.id_usuario where m.id_topico = $1
  `,[id_topico]);
  return response.rows
  }

  async create(id_topico,id_usuario,mensagem){
  const response = await database.query(`
    INSERT INTO mensagens (id_topico, id_usuario, mensagem) VALUES ($1, $2, $3) returning *
  `,[id_topico,id_usuario,mensagem]);
  return response.rows
  }
}

export default MensagensRepository

