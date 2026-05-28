import React, { useState } from 'react';
import '../styles/SearchBar.css';
import { FiSearch, FiX } from 'react-icons/fi';

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <div className="search-bar">
      <FiSearch className="search-icon" />
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search notes..."
      />
      {query && (
        <button className="clear-btn" onClick={handleClear}>
          <FiX />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
