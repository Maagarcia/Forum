import fastify from "fastify";
import cors from "@fastify/cors";
import cookie from "@fastify/cookie";
import UsuariosRoutes from "./features/usuarios/usuarios.routes.js";
import TopicosRoures from './features/topicos/topicos.routes.js'
import { AppError } from "./errors/AppError.js";
import websocket from '@fastify/websocket'
import WebsocketRoutes from "./features/ws/ws.routes.js";
import MensagensRoutes from './features/mensagens/mensagens.routes.js'

const app = fastify({
  logger: false,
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

const start = async () => {
  try {
    console.log(process.env.DB_PASSWORD)
    await app.listen({ port: 3000 });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
