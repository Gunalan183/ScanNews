'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { NewsArticle } from '@/types';
import Header from '@/components/Header';
import AudioPlayer from '@/components/AudioPlayer';
import { FaArrowLeft, FaClock, FaTag } from 'react-icons/fa';
import { format } from 'date-fns';
import Image from 'next/image';

export default function ArticlePage() {
  const params = useParams();
  const router = useRouter();
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticle();
  }, [params.id]);

  const fetchArticle = async () => {
    try {
      const res = await fetch(`/api/news/${params.id}`);
      const data = await res.json();
      setArticle(data.article);
    } catch (err) {
      console.error('Failed to fetch article:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-dark-bg">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-gray-500">Article not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg">
      <Header />
      
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <button
          onClick={() => router.back()}
          className="flex items-center text-primary hover:text-primary/80 mb-6"
        >
          <FaArrowLeft className="mr-2" />
          Back
        </button>

        <article className="bg-white dark:bg-dark-card rounded-card shadow-card overflow-hidden">
          {article.imageUrl && !article.imageUrl.includes('placeholder') ? (
            <div className="relative w-full h-64 md:h-96">
              <Image
                src={article.imageUrl}
                alt={article.title}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          ) : (
            <div className="w-full h-64 md:h-96 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <span className="text-8xl">📰</span>
            </div>
          )}

          <div className="p-6 md:p-8">
            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
              <div className="flex items-center">
                <FaClock className="mr-1" />
                {format(new Date(article.publishedAt), 'MMM dd, yyyy')}
              </div>
              <div className="flex items-center">
                <FaTag className="mr-1" />
                {article.category}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              {article.title}
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              {article.description}
            </p>

            <AudioPlayer text={article.content} title={article.title} />

            <div className="prose dark:prose-invert max-w-none mt-6">
              {article.content.split('\n').map((para, idx) => (
                <p key={idx} className="mb-4 text-lg leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
