export interface Match {
  id: number;
  homeTeam: string;
  awayTeam: string;
  homeScore: number | null;
  awayScore: number | null;
  date: string;
  time: string;
  minute: number | null;
  status: MatchStatus;
}

export type MatchStatus =
  | 'LIVE'
  | 'FT'
  | 'NS'
  | 'HT'
  | 'POSTPONED';