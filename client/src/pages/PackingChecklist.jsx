import { useState } from 'react';

export default function PackingChecklist() {
  const [item, setItem] = useState('');
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (!item) return;

    setItems([...items, { text: item, packed: false }]);
    setItem('');
  };

  const togglePacked = (index) => {
    const updated = [...items];
    updated[index].packed = !updated[index].packed;
    setItems(updated);
  };

  return (
    <div className='section'>
      <h2>Packing Checklist</h2>

      <div className='row'>
        <input
          className='input'
          placeholder='Add item'
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />

        <button className='small-btn' onClick={addItem}>
          Add
        </button>
      </div>

      {items.map((i, index) => (
        <div className='check-item' key={index}>
          <input
            type='checkbox'
            checked={i.packed}
            onChange={() => togglePacked(index)}
          />

          <span>{i.text}</span>
        </div>
      ))}
    </div>
  );
}