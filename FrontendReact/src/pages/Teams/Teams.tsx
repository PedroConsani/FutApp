import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, Shield, SlidersHorizontal, X } from 'lucide-react';

import TeamCard from '../../components/TeamCard/TeamCard';
import { teams } from '../../data/teams';

import './Teams.css';

function Teams() {
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get('q') ?? '');
  const [selectedCountry, setSelectedCountry] = useState('All countries');
  const [selectedCompetition, setSelectedCompetition] = useState('All competitions');

  useEffect(() => {
    setSearch(params.get('q') ?? '');
  }, [params]);

  const countries = [...new Set(teams.map((team) => team.country))];
  const competitions = [...new Set(teams.map((team) => team.competition))];

  const filteredTeams = useMemo(() => {
    return teams.filter((team) => {
      const searchMatches = team.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const countryMatches =
        selectedCountry === 'All countries' ||
        team.country === selectedCountry;

      const competitionMatches =
        selectedCompetition === 'All competitions' ||
        team.competition === selectedCompetition;

      return searchMatches && countryMatches && competitionMatches;
    });
  }, [search, selectedCountry, selectedCompetition]);

  const clearFilters = () => {
    setSearch('');
    setSelectedCountry('All countries');
    setSelectedCompetition('All competitions');
  };

  return (
    <main className="teams-page">
      <div className="teams-container">

        {/* HEADER */}
        <motion.header
          className="teams-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <span className="teams-eyebrow">DISCOVER FOOTBALL</span>
            <h1>Teams<span>.</span></h1>
            <p>Explore the teams that make football extraordinary.</p>
          </div>

          <div className="teams-summary">
            <Shield size={23} />
            <div>
              <strong>{teams.length} TEAMS</strong>
              <span>Across {countries.length} countries</span>
            </div>
          </div>
        </motion.header>

        {/* SEARCH AND FILTERS */}
        <section className="teams-controls">
          <div className="teams-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search teams..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            {search && (
              <button onClick={() => setSearch('')} aria-label="Clear search">
                <X size={17} />
              </button>
            )}
          </div>

          <div className="teams-filters">
            <SlidersHorizontal size={17} />

            <select
              value={selectedCountry}
              onChange={(event) => setSelectedCountry(event.target.value)}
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
                .filter((competition) =>
                  selectedCountry === 'All countries' ||
                  teams.some(
                    (team) =>
                      team.competition === competition &&
                      team.country === selectedCountry,
                  ),
                )
                .map((competition) => (
                  <option key={competition}>{competition}</option>
                ))}
            </select>
          </div>
        </section>

        {/* TEAM RESULTS */}
        <section className="teams-results">

          <div className="teams-results-header">
            <div>
              <span className="teams-section-label">TEAM DIRECTORY</span>
              <h2>Explore teams</h2>
            </div>

            <span className="teams-results-count">
              {filteredTeams.length} teams found
            </span>
          </div>

          {filteredTeams.length > 0 ? (
            <motion.div
              className="teams-grid"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: { staggerChildren: 0.06 },
                },
                hidden: {},
              }}
            >
              {filteredTeams.map((team) => (
                <motion.div
                  key={team.id}
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  <TeamCard team={team} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="teams-empty">
              <Shield size={35} />
              <h3>No teams found</h3>
              <p>Try changing your search or filters.</p>
              <button onClick={clearFilters}>Clear filters</button>
            </div>
          )}

        </section>

      </div>
    </main>
  );
}

export default Teams;