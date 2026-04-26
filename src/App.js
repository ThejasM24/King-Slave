import { useEffect, useMemo, useState } from 'react';
import PartyCard from './components/PartyCard';
import VoteResults from './components/VoteResults';

const STORAGE_KEY = 'karnataka_e_voting_results_v1';
const VOTED_KEY = 'karnataka_e_voting_has_voted_v1';

const PARTY_LIST = [
  'BJP',
  'INC (Congress)',
  'JD(S)',
  'AAP',
  'Karnataka Pragnyavantha Janatha Party',
  'SDPI',
  'BSP',
  'CPI',
  'Namma Karnataka Party',
  'Independent'
];

const createInitialVotes = () =>
  PARTY_LIST.reduce((acc, party) => {
    acc[party] = 0;
    return acc;
  }, {});

function App() {
  const [votes, setVotes] = useState(createInitialVotes);
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedParty, setSelectedParty] = useState('');

  useEffect(() => {
    const savedVotes = localStorage.getItem(STORAGE_KEY);
    const savedVotedStatus = localStorage.getItem(VOTED_KEY);

    if (savedVotes) {
      try {
        const parsed = JSON.parse(savedVotes);
        setVotes({ ...createInitialVotes(), ...parsed });
      } catch {
        setVotes(createInitialVotes());
      }
    }

    if (savedVotedStatus) {
      try {
        const parsed = JSON.parse(savedVotedStatus);
        setHasVoted(Boolean(parsed.hasVoted));
        setSelectedParty(parsed.selectedParty || '');
      } catch {
        setHasVoted(false);
        setSelectedParty('');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(votes));
  }, [votes]);

  useEffect(() => {
    localStorage.setItem(
      VOTED_KEY,
      JSON.stringify({
        hasVoted,
        selectedParty
      })
    );
  }, [hasVoted, selectedParty]);

  const totalVotes = useMemo(
    () => Object.values(votes).reduce((sum, count) => sum + count, 0),
    [votes]
  );

  const leadingParty = useMemo(() => {
    const entries = Object.entries(votes);
    const maxVotes = Math.max(...entries.map(([, count]) => count));

    if (maxVotes <= 0) return null;

    const leaders = entries.filter(([, count]) => count === maxVotes).map(([party]) => party);

    return {
      name: leaders.length === 1 ? leaders[0] : `${leaders[0]} +${leaders.length - 1} tied`,
      votes: maxVotes
    };
  }, [votes]);

  const handleVote = (partyName) => {
    if (hasVoted) return;

    setVotes((prev) => ({
      ...prev,
      [partyName]: prev[partyName] + 1
    }));
    setHasVoted(true);
    setSelectedParty(partyName);
  };

  const resetElection = () => {
    setVotes(createInitialVotes());
    setHasVoted(false);
    setSelectedParty('');
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(VOTED_KEY);
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <p className="eyebrow">Demo Frontend-Only System</p>
        <h1>Karnataka E-Voting Web App</h1>
        <p className="subtitle">Cast one vote and track live results instantly on this page.</p>
      </header>

      <VoteResults votes={votes} totalVotes={totalVotes} leadingParty={leadingParty} />

      {hasVoted ? (
        <div className="confirmation" role="status" aria-live="polite">
          ✅ Vote recorded for <strong>{selectedParty}</strong>. You can vote only once in this browser.
        </div>
      ) : (
        <div className="confirmation pending" role="status" aria-live="polite">
          You have not voted yet. Select a party below to cast your vote.
        </div>
      )}

      <section className="party-grid" aria-label="Party voting list">
        {PARTY_LIST.map((party) => {
          const partyVotes = votes[party] || 0;
          const percentage = totalVotes === 0 ? 0 : (partyVotes / totalVotes) * 100;
          const isLeading = leadingParty && partyVotes === leadingParty.votes && partyVotes > 0;

          return (
            <PartyCard
              key={party}
              partyName={party}
              votes={partyVotes}
              percentage={percentage}
              onVote={() => handleVote(party)}
              disabled={hasVoted}
              isLeading={isLeading}
            />
          );
        })}
      </section>

      <div className="actions">
        <button type="button" className="ghost-btn" onClick={resetElection}>
          Reset Mock Election Data
        </button>
      </div>
    </div>
  );
}

export default App;
