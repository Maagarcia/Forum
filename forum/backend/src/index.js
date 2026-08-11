import fastify from "fastify";
import cors from "@fastify/cors";
import cookie from "@fastify/cookie";
import UsuariosRoutes from "./features/usuarios/usuarios.routes.js";
import TopicosRoures from './features/topicos/topicos.routes.js'
import { AppError } from "./errors/AppError.js";
import websocket from '@fastify/websocket'
import WebsocketRoutes from "./features/ws/ws.routes.js";
import MensagensRoutes from './features/mensagens/mensagens.routes.js'
import dotenv from 'dotenv'

dotenv.config()
// console.log(port)

const app = fastify({
  logger: true,
});

app.register(cors, {
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",

  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type"],
  exposedHeaders: ["Set-Cookie"], // ← isso estava faltando
});

app.setErrorHandler((error, request, reply) => {
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
      status: "error",
      message: error.message,
    });
  }

  console.error("🔥 ERRO INTERNO:", error);
  
  return reply.status(500).send({
    status: "error",
    message: "Internal Server Error",
  });
});


await app.register(websocket)

app.register(WebsocketRoutes)
app.register(MensagensRoutes,{prefix:'/mensagens'})
app.register(UsuariosRoutes,{prefix: '/usuarios'});
app.register(TopicosRoures, {prefix:'/topicos'})


app.register(cookie);

const port = process.env.BACKEND_PORT || 3001

const start = async () => {
  try {
    await app.listen({port: port, host:'0.0.0.0'},()=>{
      console.log('Servidor aberto na porta: ', port);
      
    });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
