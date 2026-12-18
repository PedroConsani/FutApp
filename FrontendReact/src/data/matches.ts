import type { Match } from '../types/match';

export const matches: Match[] = [
  {
    id: 1,
    homeTeam: 'Benfica',
    awayTeam: 'Porto',
    homeScore: 2,
    awayScore: 1,
    date: '2026-12-18',
    time: '20:15',
    minute: 67,
    status: 'LIVE',
  },
  {
    id: 2,
    homeTeam: 'Sporting',
    awayTeam: 'Braga',
    homeScore: null,
    awayScore: null,
    date: '2026-12-18',
    time: '21:30',
    minute: null,
    status: 'NS',
  },
  {
    id: 3,
    homeTeam: 'Real Madrid',
    awayTeam: 'Barcelona',
    homeScore: 2,
    awayScore: 2,
    date: '2026-12-18',
    time: '18:00',
    minute: null,
    status: 'FT',
  },
];