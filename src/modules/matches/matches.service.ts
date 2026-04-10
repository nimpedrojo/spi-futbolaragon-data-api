import prisma from "../../shared/prisma/prisma";

export const MATCH_STATUS_VALUES = [
  "scheduled",
  "in_progress",
  "played",
  "final",
  "provisional",
] as const;

export type MatchStatus = (typeof MATCH_STATUS_VALUES)[number];

export interface MatchesQuery {
  teamId: string;
  status?: MatchStatus;
  limit?: number;
  offset?: number;
}

export interface MatchItem {
  id: string;
  sourceId: string;
  roundId: string;
  homeTeamName: string;
  awayTeamName: string;
  kickoffAt: string;
  status: MatchStatus;
  result: string | null;
  homeScore: number | null;
  awayScore: number | null;
  venue: string | null;
  sourceUrl: string | null;
}

export interface MatchesResponse {
  items: MatchItem[];
  pagination: {
    limit: number;
    offset: number;
    total: number;
  };
}

export const getMatchesByTeam = async (query: MatchesQuery): Promise<MatchesResponse> => {
  const limit = query.limit && query.limit > 0 ? query.limit : 20;
  const offset = query.offset && query.offset >= 0 ? query.offset : 0;

  const where = {
    rounds: {
      calendars: {
        teamId: query.teamId,
      },
    },
    ...(query.status ? { status: query.status } : {}),
  };

  const [total, matches] = await Promise.all([
    prisma.matches.count({ where }),
    prisma.matches.findMany({
      where,
      orderBy: { kickoffAt: "desc" },
      skip: offset,
      take: limit,
    }),
  ]);

  const items: MatchItem[] = matches.map((match) => ({
    id: match.id,
    sourceId: match.sourceId,
    roundId: match.roundId,
    homeTeamName: match.homeTeamName,
    awayTeamName: match.awayTeamName,
    kickoffAt: match.kickoffAt,
    status: match.status,
    result: match.result,
    homeScore: match.homeScore,
    awayScore: match.awayScore,
    venue: match.venue,
    sourceUrl: match.sourceUrl,
  }));

  return {
    items,
    pagination: {
      limit,
      offset,
      total,
    },
  };
};
