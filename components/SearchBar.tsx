'use client';

import { FaSearch } from 'react-icons/fa';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="mb-6">
      <div className="relative">
        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search news by keywords or headlines..."
          className="w-full pl-12 pr-4 py-3 rounded-card border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-card focus:border-primary outline-none text-lg"
        />
      </div>
    </div>
  );
}
