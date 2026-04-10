import prisma from "../../shared/prisma/prisma";

export interface TeamStandingsQuery {
  teamId: string;
}

export interface StandingItem {
  position: number;
  teamName: string;
  points: number;
  played: number | null;
  won: number | null;
  drawn: number | null;
  lost: number | null;
  goalsFor: number | null;
  goalsAgainst: number | null;
  goalDifference: number | null;
  sourceUrl: string | null;
}

export interface TeamStandingsResponse {
  teamId: string;
  capturedAt: string | null;
  items: StandingItem[];
}

export const getLatestStandingsByTeam = async (
  query: TeamStandingsQuery
): Promise<TeamStandingsResponse> => {
  const latestStanding = await prisma.standings.findFirst({
    where: {
      competitions: {
        teamId: query.teamId,
      },
    },
    orderBy: {
      capturedAt: "desc",
    },
    select: {
      capturedAt: true,
    },
  });

  if (!latestStanding) {
    return {
      teamId: query.teamId,
      capturedAt: null,
      items: [],
    };
  }

  const standings = await prisma.standings.findMany({
    where: {
      capturedAt: latestStanding.capturedAt,
      competitions: {
        teamId: query.teamId,
      },
    },
    orderBy: [{ position: "asc" }, { teamName: "asc" }],
  });

  return {
    teamId: query.teamId,
    capturedAt: latestStanding.capturedAt.toISOString(),
    items: standings.map((standing) => ({
      position: standing.position,
      teamName: standing.teamName,
      points: standing.points,
      played: standing.played,
      won: standing.won,
      drawn: standing.drawn,
      lost: standing.lost,
      goalsFor: standing.goalsFor,
      goalsAgainst: standing.goalsAgainst,
      goalDifference: standing.goalDifference,
      sourceUrl: standing.sourceUrl,
    })),
  };
};
