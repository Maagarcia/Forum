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

export function wsHandle(connection,req){
    const {id_usuario} =  req.params

    // console.log(id_usuario,'esse é o id do usuario');

    clients.set(id_usuario,connection)
    console.log(clients.size);
    connection.on('close',()=>{
        clients.delete(id_usuario)
    })
    
    


}