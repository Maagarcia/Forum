import { wsHandle } from "./ws.handle.js"

export default async function WebsocketRoutes(app) {    

    app.get('/:id_usuario',{ websocket: true }, async (conn, req) => {        
        return wsHandle(conn, req)
    })
}
