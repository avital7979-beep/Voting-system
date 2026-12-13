
function Scoreboard({ candidates, onReset }) {
  const totalVotes = candidates.reduce(
    (sum, c) => sum + c.votes, 0
  );

  const maxVotes = candidates.length
    ? Math.max(...candidates.map(c => c.votes))
    : 0;

  const leaders = candidates.filter(
    c => c.votes === maxVotes && maxVotes > 0
  );

  return (
    <div className="scoreboard">

      <h2>📊 לוח התוצאות</h2>

      <div className="score-stats">
        <div className="stat-box">
          <span>🗳️</span>
          <strong>{totalVotes}</strong>
          <p>סה"כ קולות</p>
        </div>

        <div className="stat-box">
          <span>👥</span>
          <strong>{candidates.length}</strong>
          <p>מועמדות</p>
        </div>
      </div>

      <div className="leaders">
        <h3>🏆 המובילות</h3>

        {leaders.length > 0 ? (
          <p>
            {leaders.map(c => `${c.image} ${c.name}`).join(' | ')}
          </p>
        ) : (
          <p>עדיין לא התקבלו הצבעות</p>
        )}
      </div>

      <button className="reset-btn" onClick={onReset}>
        🔄 איפוס הבחירות
      </button>

    </div>
  );
}

export default Scoreboard;
