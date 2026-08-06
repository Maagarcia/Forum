import { NotFound, RequiredField, ResponseError } from "./mensagens.error.js";

import { notificarTodos } from "../ws/ws.notificacoes.js";

class MensagensService {
  constructor(repository, usuarioRepository, Repository) {
    this.repository = repository;
    this.usuarioRepository = usuarioRepository
    this.topicoRepository = Repository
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

  async create(req){
    const {id_topico} =  req.params
    if(!id_topico){
      throw new RequiredField("Tópico obrigatório")
    }

    const verifyTopic = await this.topicoRepository.findById(id_topico)
    if(!verifyTopic || verifyTopic.length == 0){
      throw new NotFound('Topico inexistente')
    }

    const {id_usuario, mensagem} = req.body 
    if(!id_usuario){
      throw new RequiredField("Id do usuario obrigatório")
    }

    if(!mensagem){
      throw new RequiredField('mensagem obrigatório')
    }

    const verifyUser = await this.usuarioRepository.findById(id_usuario)

    if(!verifyUser|| verifyUser.length == 0){
      throw new NotFound("usuario não encontrado")
    }
    const response = await this.repository.create(id_topico,id_usuario,mensagem);

    if(!response){
      throw new ResponseError()
    }

    notificarTodos({type:"nova-mensagem", payload: response})
  return response;
  }
}

export default MensagensService;
