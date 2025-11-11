'use client';

import { useState } from 'react';

interface SearchBarProps {
  onSearch: (searchTerm: string) => void;
  placeholder?: string;
}

function SearchBar({ onSearch, placeholder = "Search food items..." }: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    // Real-time search as user types
    onSearch(value);
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="food-search-form"
      data-testid="food-search-form"
    >
      <div className="food-search-container">
        <input
          type="text"
          value={searchTerm}
          onChange={handleInputChange}
          placeholder={placeholder}
          className="food-search-input"
          data-testid="food-search-input"
          name="food_search"
        />
        <button 
          type="submit" 
          className="food-search-btn"
          data-testid="food-search-btn"
        >
          Search Food
        </button>
      </div>
    </form>
  );
}

export default SearchBar;