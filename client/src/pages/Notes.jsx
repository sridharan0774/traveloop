import { useState } from 'react';

export default function Notes() {
  const [note, setNote] = useState('');
  const [notes, setNotes] = useState([]);

  const addNote = () => {
    if (!note) return;

    setNotes([...notes, note]);
    setNote('');
  };

  return (
    <div className='section'>
      <h2>Trip Notes</h2>

      <textarea
        className='input textarea'
        placeholder='Write notes...'
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button className='button' onClick={addNote}>
        Save Note
      </button>

      <div style={{ marginTop: '20px' }}>
        {notes.map((n, index) => (
          <div className='note-card' key={index}>
            {n}
          </div>
        ))}
      </div>
    </div>
  );
}