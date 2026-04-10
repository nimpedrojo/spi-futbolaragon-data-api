import prisma from "../../shared/prisma/prisma";

export const SYNC_RUN_STATUS_VALUES = [
  "running",
  "completed",
  "completed_with_warnings",
  "failed",
] as const;

export type SyncRunStatus = (typeof SYNC_RUN_STATUS_VALUES)[number];

export interface LatestSyncRunParams {
  teamId: string;
}

export interface SyncIssueItem {
  [key: string]: unknown;
}

export interface SyncRunSummary {
  [key: string]: unknown;
}

export interface LatestSyncRunResponse {
  teamId: string;
  syncRunId: string | null;
  status: SyncRunStatus | null;
  startedAt: string | null;
  finishedAt: string | null;
  summary: SyncRunSummary | null;
  issues: SyncIssueItem[];
}

export const getLatestSyncRunByTeam = async (
  params: LatestSyncRunParams
): Promise<LatestSyncRunResponse> => {
  const syncRun = await prisma.sync_runs.findFirst({
    where: {
      teamId: params.teamId,
    },
    orderBy: [{ startedAt: "desc" }, { createdAt: "desc" }, { id: "desc" }],
  });

  if (!syncRun) {
    return {
      teamId: params.teamId,
      syncRunId: null,
      status: null,
      startedAt: null,
      finishedAt: null,
      summary: null,
      issues: [],
    };
  }

  return {
    teamId: params.teamId,
    syncRunId: syncRun.id,
    status: syncRun.status,
    startedAt: syncRun.startedAt.toISOString(),
    finishedAt: syncRun.finishedAt?.toISOString() ?? null,
    summary: toObjectOrNull(syncRun.summary),
    issues: toIssueArray(syncRun.issues),
  };
};

const toObjectOrNull = (value: unknown): SyncRunSummary | null => {
  if (!isPlainObject(value)) {
    return null;
  }

  return value;
};

const toIssueArray = (value: unknown): SyncIssueItem[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter(isPlainObject);
};

const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  return value !== null && typeof value === "object" && !Array.isArray(value);
};
