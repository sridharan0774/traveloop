import { useState } from 'react';
import axios from 'axios';

export default function CitySearch() {
  const [query, setQuery] = useState('');
  const [cities, setCities] = useState([]);

  const searchCities = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/cities/search?q=${query}`
      );

      setCities(res.data);
    } catch (err) {
      alert('Search failed');
    }
  };

  return (
    <div className='section'>
      <h2>Search Cities</h2>

      <div className='row'>
        <input
          className='input'
          placeholder='Search city'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button className='small-btn' onClick={searchCities}>
          Search
        </button>
      </div>
    </div>
  );
}