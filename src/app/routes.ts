import { FastifyPluginAsync } from "fastify";
import healthRoute from "../modules/health/health.route";
import matchesRoute from "../modules/matches/matches.route";
import standingsRoute from "../modules/standings/standings.route";
import syncRoute from "../modules/sync/sync.route";

export const routes: FastifyPluginAsync = async (fastify) => {
  fastify.register(healthRoute, { prefix: "/" });
  fastify.register(matchesRoute, { prefix: "/teams" });
  fastify.register(standingsRoute, { prefix: "/teams" });
  fastify.register(syncRoute, { prefix: "/sync" });
};
