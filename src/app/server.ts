import Fastify from "fastify";
import { routes } from "./routes";

export const buildServer = () => {
  const server = Fastify({ logger: true });
  server.register(routes);
  return server;
};
