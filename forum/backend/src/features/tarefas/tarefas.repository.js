class TarefaRepository {
  constructor() {
    this.tarefas = [
      { id: 1, descricao: "Fazer compras", concluido: false },
      { id: 2, descricao: "Lavar o carro", concluido: false },
      { id: 3, descricao: "Estudar Fastify", concluido: true },
      { id: 4, descricao: "Passar as coisas pra slice vertical", concluido: true },
    ];
  }

  async listar() {
    return this.tarefas
  }
}

export default TarefaRepository
