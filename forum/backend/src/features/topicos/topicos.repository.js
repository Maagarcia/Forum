import database from "../../config/config.js";

class TopicosRepository {
  async listar() {
    return (
      await database.query(
        `select t.nome, t."data-criacao" ,t.descricao , t.id_topico , t.id_usuario ,t.hash, u.nome as nome_usuario from topicos t inner join usuarios u on u.id_usuario = t.id_usuario `,
      )
    ).rows;
  }

  async create(req) {
    const response = await database.query(
      `
    WITH inserted_topics AS (
    INSERT INTO topicos (nome, descricao, id_usuario, hash)
    VALUES ($1, $2, $3, $4)
    RETURNING *
)
SELECT 
    t.nome, 
    t."data-criacao", 
    t.descricao, 
    t.id_topico, 
    t.id_usuario, 
    t.hash,
    u.nome AS nome_usuario
FROM inserted_topics t
INNER JOIN usuarios u ON u.id_usuario = t.id_usuario;   
    `,
      [req.nome, req.descricao, req.id_usuario, req.hash],
    );
    return response.rows;
  }

  async findByHash(hash) {
    const response = await database.query(
      `
  select t.nome, t."data-criacao" ,t.descricao , t.id_topico , t.id_usuario , u.nome as usuario_nome, t.hash from topicos t inner join usuarios u on u.id_usuario = t.id_usuario where t.hash = $1
  `,
      [hash],
    );
    return response.rows[0];
  }

  async findById(id_topico) {
    const response = await database.query(
      `
  SELECT * FROM topicos WHERE id_topico = $1
  `,
      [id_topico],
    );
    return response.rows[0];
  }
}

export default TopicosRepository;
