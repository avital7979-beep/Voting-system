
function Candidate({
  candidate,
  isLeader,
  maxVotes,
  onVote,
  onUndo,
  onDelete,
  onEdit,
  isEditing,
  editName,
  editImage,
  setEditName,
  setEditImage,
  onSave,
  onCancel
}) {
  // חישוב אחוז ההתקדמות
  const progress = maxVotes > 0
    ? (candidate.votes / maxVotes) * 100
    : 0;

  return (
    <div className={`candidate-card ${isLeader ? 'leader' : ''}`}>

      {isLeader && candidate.votes > 0 && (
        <span className="leader-badge">🏆 מובילה</span>
      )}

      {isEditing ? (
        <div className="edit-form">
          <h3>עריכת מועמדת</h3>

          <input
            value={editName}
            onChange={e => setEditName(e.target.value)}
            placeholder="שם המועמדת"
          />

          <input
            value={editImage}
            onChange={e => setEditImage(e.target.value)}
            placeholder="אימוג'י"
          />

          <button onClick={() => onSave(candidate.id)}>
            שמירת שינויים
          </button>

          <button className="cancel-btn" onClick={onCancel}>
            ביטול
          </button>
        </div>
      ) : (
        <>
          <div className="candidate-image">
            {candidate.image}
          </div>

          <h3>{candidate.name}</h3>

          <div className="votes-count">
            {candidate.votes}
          </div>

          <p>קולות שהתקבלו</p>

          {/* סרגל התקדמות */}
          <div className="progress-container">
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <small>{Math.round(progress)}% מהמובילה</small>
          </div>

          <div className="candidate-actions">
            <button
              className="vote-btn"
              onClick={() => onVote(candidate.id)}
            >
              👍 הצבעה
            </button>

            <button
              className="undo-btn"
              disabled={candidate.votes === 0}
              onClick={() => onUndo(candidate.id)}
            >
              ↩ בטל קול
            </button>
          </div>

          <div className="management-actions">
            <button onClick={() => onEdit(candidate)}>
              ✏️ עריכה
            </button>

            <button onClick={() => onDelete(candidate.id)}>
              🗑️ מחיקה
            </button>
          </div>
        </>
      )}

    </div>
  );
}

export default Candidate;
