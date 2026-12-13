
import { useState } from 'react';

function AddCandidate({ onAdd }) {
  const [name, setName] = useState('');
  const [image, setImage] = useState('🌷');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    onAdd(name, image);
    setName('');
    setImage('🌷');
  };

  return (
    <form className="add-candidate" onSubmit={handleSubmit}>

      <h2>➕ הוספת מועמדת חדשה</h2>

      <input
        type="text"
        placeholder="שם המועמדת"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="בחרי אימוג'י"
        value={image}
        onChange={e => setImage(e.target.value)}
      />

      <button type="submit">
        הוספת מועמדת
      </button>

    </form>
  );
}

export default AddCandidate;
