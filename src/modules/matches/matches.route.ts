import { FastifyPluginAsync, FastifySchema } from "fastify";
import { getMatchesByTeam, MATCH_STATUS_VALUES, MatchStatus } from "./matches.service";

const matchesQuerySchema = {
  type: "object",
  properties: {
    status: { type: "string", enum: [...MATCH_STATUS_VALUES] },
    limit: { type: "integer", minimum: 1, default: 20 },
    offset: { type: "integer", minimum: 0, default: 0 },
  },
} as const;

const schema: FastifySchema = {
  params: {
    type: "object",
    properties: {
      teamId: { type: "string" },
    },
    required: ["teamId"],
  },
  querystring: matchesQuerySchema,
  response: {
    200: {
      type: "object",
      properties: {
        items: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string" },
              sourceId: { type: "string" },
              roundId: { type: "string" },
              homeTeamName: { type: "string" },
              awayTeamName: { type: "string" },
              kickoffAt: { type: "string" },
              status: { type: "string", enum: [...MATCH_STATUS_VALUES] },
              result: { type: ["string", "null"] },
              homeScore: { type: ["integer", "null"] },
              awayScore: { type: ["integer", "null"] },
              venue: { type: ["string", "null"] },
              sourceUrl: { type: ["string", "null"] },
            },
            required: [
              "id",
              "sourceId",
              "roundId",
              "homeTeamName",
              "awayTeamName",
              "kickoffAt",
              "status",
              "result",
              "homeScore",
              "awayScore",
              "venue",
              "sourceUrl",
            ],
          },
        },
        pagination: {
          type: "object",
          properties: {
            limit: { type: "integer" },
            offset: { type: "integer" },
            total: { type: "integer" },
          },
          required: ["limit", "offset", "total"],
        },
      },
      required: ["items", "pagination"],
    },
  },
};

type MatchesRouteQuery = {
  status?: MatchStatus;
  limit?: number;
  offset?: number;
};

const matchesRoute: FastifyPluginAsync = async (fastify) => {
  fastify.get<{ Params: { teamId: string }; Querystring: MatchesRouteQuery }>(
    "/:teamId/matches",
    { schema },
    async (request, reply) => {
      const { teamId } = request.params;
      const { status, limit, offset } = request.query;

      const response = await getMatchesByTeam({
        teamId,
        status,
        limit,
        offset,
      });

      return reply.code(200).send(response);
    }
  );
};

export default matchesRoute;
