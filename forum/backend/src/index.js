import fastify from "fastify";
import cors from "@fastify/cors";
import cookie from "@fastify/cookie";
import UsuariosRoutes from "./features/usuarios/usuarios.routes.js";
import { AppError } from "./errors/AppError.js";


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

app.register(UsuariosRoutes,{prefix: '/usuarios'});

app.register(cookie);

const start = async () => {
  try {
    await app.listen({ port: 3000 });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
