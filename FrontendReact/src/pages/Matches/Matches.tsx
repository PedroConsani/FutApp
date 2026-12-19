import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Radio,
  SlidersHorizontal,
} from 'lucide-react';

import MatchCard from '../../components/MatchCard/MatchCard';
import { matches } from '../../data/matches';
import { teams } from '../../data/teams';

import './Matches.css';

type FilterType = 'ALL' | 'LIVE' | 'UPCOMING' | 'FINISHED';

function Matches() {
  const [selectedDate, setSelectedDate] = useState('2026-12-18');
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('ALL');
  const [selectedCountry, setSelectedCountry] = useState('All countries');
  const [selectedCompetition, setSelectedCompetition] = useState('All competitions');

  const countries = [...new Set(matches.map((match) => match.country))];
  const competitions = [...new Set(matches.map((match) => match.competition))];

  const filteredMatches = useMemo(() => {
    return matches.filter((match) => {
      const dateMatches = match.date === selectedDate;

      const statusMatches =
        selectedFilter === 'ALL' ||
        (selectedFilter === 'LIVE' && (match.status === 'LIVE' || match.status === 'HT')) ||
        (selectedFilter === 'UPCOMING' && match.status === 'NS') ||
        (selectedFilter === 'FINISHED' && match.status === 'FT');

      const countryMatches =
        selectedCountry === 'All countries' || match.country === selectedCountry;

      const competitionMatches =
        selectedCompetition === 'All competitions' ||
        match.competition === selectedCompetition;

      return dateMatches && statusMatches && countryMatches && competitionMatches;
    });
  }, [selectedDate, selectedFilter, selectedCountry, selectedCompetition]);

  const groupedMatches = filteredMatches.reduce<Record<string, typeof matches>>(
    (groups, match) => {
      if (!groups[match.competition]) {
        groups[match.competition] = [];
      }

      groups[match.competition].push(match);
      return groups;
    },
    {},
  );

  const liveCount = matches.filter(
    (match) => match.status === 'LIVE' || match.status === 'HT',
  ).length;

  const favoriteTeamIds = (() => {
    try {
      return JSON.parse(localStorage.getItem('myfooty-team-favorites') ?? '[]') as number[];
    } catch {
      return [];
    }
  })();
  const favoriteTeamNames = teams
    .filter((team) => favoriteTeamIds.includes(team.id))
    .map((team) => team.name);
  const followedHistory = matches.filter(
    (match) => match.status === 'FT' &&
      favoriteTeamNames.some((name) => match.homeTeam.includes(name) || match.awayTeam.includes(name)),
  );

  const changeDate = (days: number) => {
    const date = new Date(`${selectedDate}T12:00:00`);
    date.setDate(date.getDate() + days);
    setSelectedDate(date.toISOString().split('T')[0]);
  };

  const formattedDate = new Date(`${selectedDate}T12:00:00`).toLocaleDateString(
    'en-GB',
    {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
  );

  const dateOptions = [
    { label: 'Yesterday', offset: -1 },
    { label: 'Today', offset: 0 },
    { label: 'Tomorrow', offset: 1 },
  ];

  const baseDate = new Date('2026-12-18T12:00:00');

  const getDate = (offset: number) => {
    const date = new Date(baseDate);
    date.setDate(date.getDate() + offset);
    return date.toISOString().split('T')[0];
  };

  return (
    <main className="matches-page">
      <div className="matches-container">

        <motion.header
          className="matches-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <span className="matches-eyebrow">MATCH CENTER</span>
            <h1>Matches<span>.</span></h1>
            <p>Follow every moment of football.</p>
          </div>

          <div className="matches-live-summary">
            <span className="live-dot" />
            <div>
              <strong>{liveCount} LIVE</strong>
              <span>Matches in progress</span>
            </div>
            <Radio size={21} />
          </div>
        </motion.header>

        <section className="matches-date-section">
          <div className="matches-date-top">
            <div>
              <span className="matches-section-label">FIXTURES & RESULTS</span>
              <h2>{formattedDate}</h2>
            </div>

            <div className="date-navigation">
              <button onClick={() => changeDate(-1)} aria-label="Previous day">
                <ChevronLeft size={19} />
              </button>

              <button onClick={() => changeDate(1)} aria-label="Next day">
                <ChevronRight size={19} />
              </button>

              <button className="calendar-button" onClick={() => {
                const input = document.getElementById('match-date') as HTMLInputElement;
                input?.showPicker();
              }}>
                <CalendarDays size={17} />
                <span>Calendar</span>
              </button>

              <input
                id="match-date"
                type="date"
                value={selectedDate}
                onChange={(event) => setSelectedDate(event.target.value)}
                className="hidden-date-input"
              />
            </div>
          </div>

          <div className="date-tabs">
            {dateOptions.map((option) => (
              <button
                key={option.label}
                className={selectedDate === getDate(option.offset) ? 'selected' : ''}
                onClick={() => setSelectedDate(getDate(option.offset))}
              >
                <span>{option.label}</span>
                <small>
                  {new Date(getDate(option.offset) + 'T12:00:00').toLocaleDateString(
                    'en-GB',
                    { day: '2-digit', month: 'short' },
                  )}
                </small>
              </button>
            ))}
          </div>
        </section>

        <section className="matches-controls">
          <div className="match-filters">
            {(['ALL', 'LIVE', 'UPCOMING', 'FINISHED'] as FilterType[]).map((filter) => (
              <button
                key={filter}
                className={selectedFilter === filter ? 'active' : ''}
                onClick={() => setSelectedFilter(filter)}
              >
                {filter === 'ALL' ? 'All matches' : filter}
                {filter === 'LIVE' && liveCount > 0 && (
                  <span className="filter-live-count">{liveCount}</span>
                )}
              </button>
            ))}
          </div>

          <div className="matches-dropdowns">
            <SlidersHorizontal size={17} />

            <select
              value={selectedCountry}
              onChange={(event) => {
                setSelectedCountry(event.target.value);
                setSelectedCompetition('All competitions');
              }}
            >
              <option>All countries</option>
              {countries.map((country) => (
                <option key={country}>{country}</option>
              ))}
            </select>

            <select
              value={selectedCompetition}
              onChange={(event) => setSelectedCompetition(event.target.value)}
            >
              <option>All competitions</option>
              {competitions
                .filter((competition) => {
                  if (selectedCountry === 'All countries') return true;
                  return matches.some(
                    (match) =>
                      match.competition === competition &&
                      match.country === selectedCountry,
                  );
                })
                .map((competition) => (
                  <option key={competition}>{competition}</option>
                ))}
            </select>
          </div>
        </section>

        <section className="matches-results">
          <div className="matches-results-heading">
            <div>
              <span className="matches-section-label">SCHEDULE</span>
              <h2>All matches</h2>
            </div>

            <span className="matches-total">
              {filteredMatches.length} matches
            </span>
          </div>

          {Object.entries(groupedMatches).length > 0 ? (
            <div className="matches-groups">
              {Object.entries(groupedMatches).map(([competition, competitionMatches], index) => (
                <motion.div
                  className="competition-group"
                  key={competition}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <div className="competition-group-header">
                    <div className="competition-group-info">
                      <img
                        src={competitionMatches[0].competitionLogo}
                        alt=""
                      />
                      <div>
                        <strong>{competition}</strong>
                        <span>{competitionMatches[0].country}</span>
                      </div>
                    </div>

                    <span>{competitionMatches.length} matches</span>
                  </div>

                  <div className="competition-group-matches">
                    {competitionMatches.map((match) => (
                      <MatchCard key={match.id} match={match} />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="matches-empty">
              <CalendarDays size={35} />
              <h3>No matches found</h3>
              <p>There are no matches for this date or selected filters.</p>
              <button onClick={() => {
                setSelectedFilter('ALL');
                setSelectedCountry('All countries');
                setSelectedCompetition('All competitions');
              }}>
                Clear filters
              </button>
            </div>
          )}
        </section>

        <section className="followed-history">
          <div className="matches-results-heading">
            <div>
              <span className="matches-section-label">FOLLOWED TEAMS</span>
              <h2>Match history</h2>
            </div>
          </div>
          {followedHistory.length > 0 ? (
            <div className="followed-history-list">
              {followedHistory.map((match) => (
                <div className="followed-history-row" key={match.id}>
                  <strong>{match.homeTeam}</strong>
                  <span>{match.homeScore} - {match.awayScore}</span>
                  <strong>{match.awayTeam}</strong>
                  <small>{match.date}</small>
                </div>
              ))}
            </div>
          ) : (
            <p className="followed-history-empty">No followed-team match history yet.</p>
          )}
        </section>

      </div>
    </main>
  );
}

export default Matches;