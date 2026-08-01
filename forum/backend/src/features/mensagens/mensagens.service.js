import { NotFound, RequiredField } from "./mensagens.error.js";

class MensagensService {
  constructor(repository) {
    this.repository = repository;
  }

  async listar() {
    const response = await this.repository.listar();
    if (!response || response.length === 0) {
      // Boa prática: usando o AppError customizado que você criou!
      throw new NotFound();
    }
    return response;
  }

  async findByTopicId(req) {
    const { id_topico } = req.params;
    if (!id_topico || isNaN(id_topico)) {
      throw new RequiredField("Campos invalidos");
    }
    const response = await this.repository.findByTopicId(id_topico);
    return response;
  }
}

export default MensagensService;
