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

import { notificarTodos } from "./ws.notificacoes.js";

export function wsHandle(connection, req) {
  const { id_usuario } = req.params;

//   console.log(id_usuario, "esse é o id do usuario");

  clients.set(id_usuario, connection);
  console.log(clients.size);

  notificarTodos({
    type: "usuario-online",
    payload: { ids: clients.size},
  });
  connection.on("close", () => {
    clients.delete(id_usuario);
    console.log(clients.size)
    console.log("cliente saiu da aba");

    notificarTodos({
      type: "usuario-online",
      payload: { ids: clients.size },
    });
  });
}
