'use client';

import { useState, useEffect } from 'react';
import { NewsArticle, Category } from '@/types';
import NewsCard from '@/components/NewsCard';
import Header from '@/components/Header';
import CategoryFilter from '@/components/CategoryFilter';
import SearchBar from '@/components/SearchBar';

export default function NewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<NewsArticle[]>([]);
  const [category, setCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [safeMode, setSafeMode] = useState(false);

  useEffect(() => {
    fetchNews();
    const stored = localStorage.getItem('safeMode');
    setSafeMode(stored === 'true');
  }, []);

  useEffect(() => {
    filterArticles();
  }, [articles, category, searchQuery, safeMode]);

  const fetchNews = async () => {
    try {
      const res = await fetch('/api/news');
      const data = await res.json();
      setArticles(data.articles || []);
    } catch (err) {
      console.error('Failed to fetch news:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterArticles = () => {
    let filtered = articles;

    if (safeMode) {
      filtered = filtered.filter(a => !a.isSensitive);
    }

    if (category !== 'all') {
      filtered = filtered.filter(a => a.category === category);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(a =>
        a.title.toLowerCase().includes(query) ||
        a.description.toLowerCase().includes(query)
      );
    }

    setFilteredArticles(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg">
      <Header safeMode={safeMode} onSafeModeChange={setSafeMode} />
      
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <CategoryFilter selected={category} onChange={setCategory} />

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No articles found
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map(article => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
