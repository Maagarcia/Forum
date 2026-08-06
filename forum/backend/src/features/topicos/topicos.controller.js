import { RequiredField } from "./topicos.error.js";
import crypto from "crypto";

class Controller {
  constructor(service) {
    this.service = service;
  }

  async listar(req, res) {
    // Deixamos o erro subir para o Error Handler Global resolver de forma limpa
    const response = await this.service.listar();
    return res.send({ status: "OK", data: response });
  }

  async create(req, res) {
    
    const hash = crypto.randomBytes(3).toString("hex");

    const { id_usuario, nome, descricao } = req.body;

    if (!nome) {
      throw new RequiredField("Nome é obrigatório");
    }

    if (!id_usuario) {
      throw new RequiredField("Id_usuario é obrigatório");
    }

    const response = await this.service.create({
      id_usuario,
      nome,
      descricao,
      hash,
    });    
    return res.send(response);
  }

  async findByHash(req) {
    const { hash } = req.params;
    if(!hash){
        throw RequiredField("Hash não fornecida")
    }
    const response = await this.service.findByHash(hash);
    return response;
  }

  async findById(req, res){
  const response = await this.service.findById(req, res);
  return response;
  }
}

export default Controller;
