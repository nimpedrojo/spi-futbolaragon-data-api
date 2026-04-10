import { FastifyPluginAsync, FastifySchema } from "fastify";
import {
  getLatestSyncRunByTeam,
  SYNC_RUN_STATUS_VALUES,
} from "./sync.service";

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
        syncRunId: { type: ["string", "null"] },
        status: { type: ["string", "null"], enum: [...SYNC_RUN_STATUS_VALUES, null] },
        startedAt: { type: ["string", "null"] },
        finishedAt: { type: ["string", "null"] },
        summary: {
          type: ["object", "null"],
          additionalProperties: true,
        },
        issues: {
          type: "array",
          items: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      required: [
        "teamId",
        "syncRunId",
        "status",
        "startedAt",
        "finishedAt",
        "summary",
        "issues",
      ],
    },
  },
};

const syncRoute: FastifyPluginAsync = async (fastify) => {
  fastify.get<{ Params: { teamId: string } }>(
    "/teams/:teamId/latest",
    { schema },
    async (request, reply) => {
      const response = await getLatestSyncRunByTeam({
        teamId: request.params.teamId,
      });

      return reply.code(200).send(response);
    }
  );
};

export default syncRoute;
