'use client';

import { useState } from 'react';
import { FaNewspaper, FaUsers, FaChartLine, FaSignOutAlt } from 'react-icons/fa';
import ArticleManager from './ArticleManager';
import UserManager from './UserManager';
import Analytics from './Analytics';

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'articles' | 'users' | 'analytics'>('articles');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg">
      <header className="bg-white dark:bg-dark-card shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Admin Panel</h1>
          <button
            onClick={onLogout}
            className="flex items-center text-red-500 hover:text-red-600"
          >
            <FaSignOutAlt className="mr-2" />
            Logout
          </button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-4 mb-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('articles')}
            className={`flex items-center px-6 py-3 rounded-card font-semibold whitespace-nowrap ${
              activeTab === 'articles'
                ? 'bg-primary text-white'
                : 'bg-white dark:bg-dark-card text-gray-700 dark:text-gray-300'
            }`}
          >
            <FaNewspaper className="mr-2" />
            Articles
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center px-6 py-3 rounded-card font-semibold whitespace-nowrap ${
              activeTab === 'users'
                ? 'bg-primary text-white'
                : 'bg-white dark:bg-dark-card text-gray-700 dark:text-gray-300'
            }`}
          >
            <FaUsers className="mr-2" />
            Users
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center px-6 py-3 rounded-card font-semibold whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'bg-primary text-white'
                : 'bg-white dark:bg-dark-card text-gray-700 dark:text-gray-300'
            }`}
          >
            <FaChartLine className="mr-2" />
            Analytics
          </button>
        </div>

        {activeTab === 'articles' && <ArticleManager />}
        {activeTab === 'users' && <UserManager />}
        {activeTab === 'analytics' && <Analytics />}
      </div>
    </div>
  );
}
