import { AppError } from "../../errors/AppError.js";
import { NotFound, RequiredField } from "./topicos.error.js";
import clients from "../ws/clients.js";

import { notificarTodos, notificarTopico } from "../ws/ws.notificacoes.js";

class Service {
  constructor(repository, usuarioRepository) {
    this.repository = repository;
    this.usuarioRepository = usuarioRepository;
  }

  async listar() {
    const response = await this.repository.listar();
    if (!response || response.length === 0) {
      // Boa prática: usando o AppError customizado que você criou!
      throw new NotFound();
    }
    return response;
  }

  async create(req) {
    const verifyUser = await this.usuarioRepository.findById(req.id_usuario);
    if (!verifyUser || verifyUser == "") {
      throw new NotFound("Usuario não encontrado");
    }

    const response = await this.repository.create(req);
    if (!response) {
      throw new AppError("Erro em criar");
    }

    notificarTodos({
      type: "novo-topico",
      payload: response,
    });

    return response;
  }

  async findByHash(hash) {
    const response = await this.repository.findByHash(hash);
    if (!response || response == "") {
      throw new NotFound("Hash inválida");
    }
    return response;
  }

  async findById(req) {
    const { id_topico } = req.params;
    if (!id_topico || isNaN(id_topico)) {
      throw new RequiredField(
        "Id do tópico não é um numero ou não foi especificado",
      );
    }
    const response = await this.repository.findById(id_topico);
    return response;
  }
}

export default Service;
