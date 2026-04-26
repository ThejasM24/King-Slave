function PartyCard({ partyName, votes, percentage, onVote, disabled, isLeading }) {
  return (
    <article className={`party-card ${isLeading ? 'leading' : ''}`}>
      <div className="party-head">
        <h2>{partyName}</h2>
        {isLeading && <span className="leader-badge">Leading</span>}
      </div>
      <p className="vote-count">Votes: {votes}</p>
      <div className="progress-wrap" role="progressbar" aria-valuenow={Math.round(percentage)} aria-valuemin="0" aria-valuemax="100">
        <div className="progress-bar" style={{ width: `${percentage}%` }} />
      </div>
      <p className="percentage">{percentage.toFixed(1)}%</p>
      <button type="button" className="vote-btn" onClick={onVote} disabled={disabled}>
        Vote
      </button>
    </article>
  );
}

export default PartyCard;
