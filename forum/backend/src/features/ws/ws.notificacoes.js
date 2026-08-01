import clients from "./clients.js";

export function notificarTodos(evento) {
    console.log('notificando os clientes');
    
  for (const [, connection] of clients) {
    if (connection.readyState === 1) {
      connection.send(JSON.stringify(evento));
    }
  }
}

export function usuariosOnline() {
  return [...clients.keys()]
}