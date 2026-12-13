
import { useState } from 'react';
import './App.css';
import Candidate from './Candidate';
import Scoreboard from './Scoreboard';
import AddCandidate from './AddCandidate';

function App() {
  const [candidates, setCandidates] = useState([
    { id: 1, name: 'שרה', image: '🌸', votes: 0 },
    { id: 2, name: 'רבקה', image: '⭐', votes: 0 },
    { id: 3, name: 'רחל', image: '🦋', votes: 0 },
    { id: 4, name: 'לאה', image: '💗', votes: 0 }
  ]);

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editImage, setEditImage] = useState('');

  // חיפוש ומיון
  const [search, setSearch] = useState('');
  const [sortMode, setSortMode] = useState('default');

  const handleVote = (id) => {
    setCandidates(prev =>
      prev.map(c =>
        c.id === id ? { ...c, votes: c.votes + 1 } : c
      )
    );
  };

  const handleUndo = (id) => {
    setCandidates(prev =>
      prev.map(c =>
        c.id === id
          ? { ...c, votes: Math.max(0, c.votes - 1) }
          : c
      )
    );
  };

  const handleReset = () => {
    setCandidates(prev =>
      prev.map(c => ({ ...c, votes: 0 }))
    );
  };

  const handleAdd = (name, image) => {
    if (!name.trim()) return;

    setCandidates(prev => [
      ...prev,
      {
        id: Date.now(),
        name: name.trim(),
        image,
        votes: 0
      }
    ]);
  };

  const handleEditStart = (candidate) => {
    setEditingId(candidate.id);
    setEditName(candidate.name);
    setEditImage(candidate.image);
  };

  const handleEditSave = (id) => {
    if (!editName.trim() || !editImage.trim()) return;

    setCandidates(prev =>
      prev.map(c =>
        c.id === id
          ? { ...c, name: editName.trim(), image: editImage }
          : c
      )
    );

    setEditingId(null);
  };

  // מחיקה עם אישור
  const handleDelete = (id) => {
    const candidate = candidates.find(c => c.id === id);

    if (!candidate) return;

    const approved = window.confirm(
      `האם את בטוחה שברצונך למחוק את ${candidate.name}?`
    );

    if (approved) {
      setCandidates(prev => prev.filter(c => c.id !== id));
    }
  };

  const maxVotes = candidates.length
    ? Math.max(...candidates.map(c => c.votes))
    : 0;

  // מציאת המובילות
  const leaders = candidates.filter(
    c => maxVotes > 0 && c.votes === maxVotes
  );

  // חיפוש לפי שם
  const filteredCandidates = candidates.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  // מיון לפי קולות
  const displayedCandidates = [...filteredCandidates];

  if (sortMode === 'votes') {
    displayedCandidates.sort((a, b) => b.votes - a.votes);
  } else if (sortMode === 'name') {
    displayedCandidates.sort((a, b) =>
      a.name.localeCompare(b.name, 'he')
    );
  }

  return (
    <div className="app-container">

      <header className="header">
        <h1>🌟 הבחירה שלנו 🌟</h1>
        <p>מערכת בחירות חכמה ומעוצבת</p>
      </header>

      <Scoreboard
        candidates={candidates}
        onReset={handleReset}
      />

      {/* הודעת זכייה */}
      {leaders.length > 0 && (
        <div className="winner-banner">
          {leaders.length === 1 ? (
            <>
              <span>🏆</span>
              <h2>כל הכבוד ל{leaders[0].name}!</h2>
              <p>כרגע היא מובילה עם {maxVotes} קולות!</p>
            </>
          ) : (
            <>
              <span>🏆</span>
              <h2>יש לנו תיקו!</h2>
              <p>
                {leaders.map(c => c.name).join(' ו-')}
                {' '}מובילות עם {maxVotes} קולות כל אחת.
              </p>
            </>
          )}
        </div>
      )}

      <AddCandidate onAdd={handleAdd} />

      <section className="candidates-section">
        <h2>המועמדות שלנו</h2>

        {/* חיפוש ומיון */}
        <div className="filter-controls">
          <input
            type="text"
            placeholder="🔍 חיפוש מועמדת..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            value={sortMode}
            onChange={e => setSortMode(e.target.value)}
          >
            <option value="default">סדר רגיל</option>
            <option value="votes">מספר קולות - מהגבוה לנמוך</option>
            <option value="name">סדר לפי שם</option>
          </select>
        </div>

        <div className="candidates-grid">
          {displayedCandidates.map(c => (
            <Candidate
              key={c.id}
              candidate={c}
              isLeader={maxVotes > 0 && c.votes === maxVotes}
              maxVotes={maxVotes}
              onVote={handleVote}
              onUndo={handleUndo}
              onDelete={handleDelete}
              onEdit={handleEditStart}
              isEditing={editingId === c.id}
              editName={editName}
              editImage={editImage}
              setEditName={setEditName}
              setEditImage={setEditImage}
              onSave={handleEditSave}
              onCancel={() => setEditingId(null)}
            />
          ))}
        </div>

        {displayedCandidates.length === 0 && (
          <p className="no-results">
            לא נמצאו מועמדות מתאימות לחיפוש.
          </p>
        )}
      </section>

    </div>
  );
}

export default App;
