// src/components/SearchBar.tsx
"use client";

import { useState, useEffect } from "react";

interface Props {
  onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: Props) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => onSearch(query), 300);
    return () => clearTimeout(timer);
  }, [query, onSearch]);

  return (
    <div className="flex gap-2 w-full max-w-md">
      <input
        id="food-search"
        type="text"
        placeholder="What do you like to eat today?"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="food-input flex-1"
      />
      <button className="food-btn rounded-lg bg-orange-500 px-6 py-3 text-white font-medium hover:bg-orange-600 transition">
        Find Meal
      </button>
    </div>
  );
}
