// class WebsocketController {
//     async wsHandle(connection, req) {
//         console.log('tentando conectar com o cliente');

//         try {
//             connection.on('message',async(raw)=>{
//                 const evento = JSON.parse(raw)

//                 switch (evento.type){
//                     case 'login':{
//                         const response = await this.topicRepo.listar()
//                         connection.send((response))
//                     }

//                 }
//             })
//             connection.on('close',()=>{
//                 console.log('cliente fechou a aba');

//             })
//         } catch (error) {

//         }
//     }
// }

// export default WebsocketController

import clients from "./clients.js";

import {
  listarOnlineTopico,
  notificarTodos,
  notificarTopico,
} from "./ws.notificacoes.js";

export function wsHandle(connection, req) {
  const { id_usuario } = req.params;

  //   console.log(id_usuario, "esse é o id do usuario");

  clients.set(id_usuario, { connection, topico: undefined });
  // console.log(clients);
  console.log(clients.size, "tanabho da lista de cleintes");

  notificarTodos({
    type: "usuario-online",
    payload: { ids: clients.size },
  });

  connection.on("message", (raw) => {
    const evento = JSON.parse(raw);
    switch (evento.type) {
      case "usuario-entrou-topico": {
        const cliente = clients.get(id_usuario);
        const id_topico = evento.payload.id_topico;
        if (cliente) cliente.topico = id_topico;
        console.log(cliente);
        notificarTopico(id_topico, {
          type: "usuario-online-topico",
          payload: listarOnlineTopico(id_topico),
        });

        break;
      }

      case "usuario-saiu-topico": {
        const cliente = clients.get(id_usuario);
        // console.log(cliente.topico)
        const topicoAnterior = cliente.topico;
        if (cliente) cliente.topico = undefined;
        if (topicoAnterior) {
          notificarTopico(topicoAnterior, {
            type: "usuario-online-topico",
            payload: listarOnlineTopico(topicoAnterior),
          });
        }

        break;
      }
    }
  });

  connection.on("close", () => {
    clients.delete(id_usuario);
    console.log(clients.size);
    console.log("cliente saiu da aba");

    notificarTodos({
      type: "usuario-online",
      payload: { ids: clients.size },
    });
  });
}
