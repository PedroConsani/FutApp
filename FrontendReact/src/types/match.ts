export interface Match {
  id: number;

  homeTeam: string;
  awayTeam: string;

  homeTeamLogo: string;
  awayTeamLogo: string;

  homeScore: number | null;
  awayScore: number | null;

  date: string;
  time: string;
  minute: number | null;

  status: MatchStatus;

  competition: string;
  country: string;
  competitionLogo: string;
}

export type MatchStatus =
  | 'LIVE'
  | 'FT'
  | 'NS'
  | 'HT'
  | 'POSTPONED';