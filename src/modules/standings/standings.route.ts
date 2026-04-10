import { FastifyPluginAsync, FastifySchema } from "fastify";
import { getLatestStandingsByTeam } from "./standings.service";

const schema: FastifySchema = {
  params: {
    type: "object",
    properties: {
      teamId: { type: "string" },
    },
    required: ["teamId"],
  },
  response: {
    200: {
      type: "object",
      properties: {
        teamId: { type: "string" },
        capturedAt: { type: ["string", "null"] },
        items: {
          type: "array",
          items: {
            type: "object",
            properties: {
              position: { type: "integer" },
              teamName: { type: "string" },
              points: { type: "integer" },
              played: { type: ["integer", "null"] },
              won: { type: ["integer", "null"] },
              drawn: { type: ["integer", "null"] },
              lost: { type: ["integer", "null"] },
              goalsFor: { type: ["integer", "null"] },
              goalsAgainst: { type: ["integer", "null"] },
              goalDifference: { type: ["integer", "null"] },
              sourceUrl: { type: ["string", "null"] },
            },
            required: [
              "position",
              "teamName",
              "points",
              "played",
              "won",
              "drawn",
              "lost",
              "goalsFor",
              "goalsAgainst",
              "goalDifference",
              "sourceUrl",
            ],
          },
        },
      },
      required: ["teamId", "capturedAt", "items"],
    },
  },
};

const standingsRoute: FastifyPluginAsync = async (fastify) => {
  fastify.get<{ Params: { teamId: string } }>(
    "/:teamId/standings",
    { schema },
    async (request, reply) => {
      const response = await getLatestStandingsByTeam({
        teamId: request.params.teamId,
      });

      return reply.code(200).send(response);
    }
  );
};

export default standingsRoute;
