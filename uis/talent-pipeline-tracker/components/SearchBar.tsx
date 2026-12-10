
'use client';

import { useState, useCallback } from 'react';

interface SearchBarProps {
  onSearch: (term: string) => void;
  defaultValue?: string;
}

export default function SearchBar({
  onSearch,
  defaultValue = '',
}: SearchBarProps) {
  const [term, setTerm] = useState(defaultValue);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setTerm(value);
      onSearch(value);
    },
    [onSearch]
  );

  return (
    <div className="w-full">
      <label className="sr-only" htmlFor="candidate-search">
        Buscar candidaturas
      </label>

      <div className="relative w-full">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>

        <input
          id="candidate-search"
          type="text"
          placeholder="Buscar por nombre o email..."
          value={term}
          onChange={handleChange}
          className="w-full h-12 pl-12 pr-4 bg-[#f8fafb] border border-[#e2e9ed] rounded-xl text-sm text-[#102b35] placeholder:text-gray-400 outline-none transition-all focus:bg-white focus:border-[#147d78] focus:ring-4 focus:ring-[#147d78]/10"
        />
      </div>
    </div>
  );
}
