import clients from "./clients.js";

export function notificarTodos(evento) {
    console.log('notificando os clientes');
    
  for (const [ ,{connection}] of clients) {
    if (connection.readyState === 1) {
      connection.send(JSON.stringify(evento));
    }
  }
}

export function notificarTopico(id_topico, evento){
  console.log()
  for (const [, cliente] of clients){
    if(cliente.topico === id_topico && cliente.connection.readyState === 1){
      cliente.connection.send(JSON.stringify(evento))
    }
  }
}

export function listarOnlineTopico(id_topico){
  const onlines = []
  for (const [id_usuario, cliente] of clients){
    if(cliente.topico === id_topico && cliente.connection.readyState === 1){
      onlines.push(id_usuario)
      console.log(onlines)
    }
  }
  return onlines
}

export function usuariosOnline() {
  return [...clients.keys()]
}