'use client';

import Link from 'next/link';
import { useTheme } from '@/contexts/ThemeContext';
import { FaNewspaper, FaCog, FaMoon, FaSun, FaShieldAlt } from 'react-icons/fa';

interface HeaderProps {
  safeMode?: boolean;
  onSafeModeChange?: (value: boolean) => void;
}

export default function Header({ safeMode, onSafeModeChange }: HeaderProps) {
  const { isDark, toggleTheme } = useTheme();

  const handleSafeModeToggle = () => {
    const newValue = !safeMode;
    onSafeModeChange?.(newValue);
    localStorage.setItem('safeMode', String(newValue));
  };

  return (
    <header className="bg-white dark:bg-dark-card shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/news" className="flex items-center space-x-2">
            <FaNewspaper className="text-2xl text-primary" />
            <span className="text-xl font-bold">ScanNews</span>
          </Link>

          <nav className="flex items-center space-x-4">
            {onSafeModeChange && (
              <button
                onClick={handleSafeModeToggle}
                className={`p-2 rounded-full ${safeMode ? 'text-secondary' : 'text-gray-400'}`}
                title="Safe Mode"
              >
                <FaShieldAlt className="text-xl" />
              </button>
            )}
            <button
              onClick={toggleTheme}
              className="p-2 text-gray-700 dark:text-gray-300 hover:text-primary"
              title="Toggle Theme"
            >
              {isDark ? <FaSun className="text-xl" /> : <FaMoon className="text-xl" />}
            </button>
            <Link href="/admin" className="text-gray-700 dark:text-gray-300 hover:text-primary">
              <FaCog className="text-xl" />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
