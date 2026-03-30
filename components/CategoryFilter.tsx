'use client';

import { Category } from '@/types';

const categories: { value: Category; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'technology', label: 'Technology' },
  { value: 'sports', label: 'Sports' },
  { value: 'politics', label: 'Politics' },
  { value: 'education', label: 'Education' },
  { value: 'awards', label: 'Awards' },
  { value: 'business', label: 'Business' }
];

interface CategoryFilterProps {
  selected: Category;
  onChange: (category: Category) => void;
}

export default function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
      {categories.map(cat => (
        <button
          key={cat.value}
          onClick={() => onChange(cat.value)}
          className={`px-4 py-2 rounded-card whitespace-nowrap transition-colors ${
            selected === cat.value
              ? 'bg-primary text-white'
              : 'bg-white dark:bg-dark-card text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
