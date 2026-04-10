import "dotenv/config";
import { buildServer } from "./app/server";
import { env } from "./config/env";

const server = buildServer();

const start = async () => {
  try {
    await server.listen({ port: env.PORT, host: "0.0.0.0" });
    console.log(`Server listening on http://0.0.0.0:${env.PORT}`);
  } catch (error) {
    server.log.error(error);
    process.exit(1);
  }
};

start();
