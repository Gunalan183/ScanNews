'use client';

import Link from 'next/link';
import Image from 'next/image';
import { NewsArticle } from '@/types';
import { format } from 'date-fns';
import { FaClock, FaTag } from 'react-icons/fa';

interface NewsCardProps {
  article: NewsArticle;
}

export default function NewsCard({ article }: NewsCardProps) {
  return (
    <Link href={`/article/${article.id}`}>
      <div className="bg-white dark:bg-dark-card rounded-card shadow-card hover:shadow-card-hover transition-shadow overflow-hidden cursor-pointer h-full flex flex-col">
        {article.imageUrl && !article.imageUrl.includes('placeholder') ? (
          <div className="relative w-full h-48">
            <Image
              src={article.imageUrl}
              alt={article.title}
              fill
              className="object-cover"
              loading="lazy"
              unoptimized
            />
          </div>
        ) : (
          <div className="w-full h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
            <span className="text-4xl">📰</span>
          </div>
        )}
        
        <div className="p-4 flex-1 flex flex-col">
          <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mb-2">
            <div className="flex items-center">
              <FaClock className="mr-1" />
              {format(new Date(article.publishedAt), 'MMM dd')}
            </div>
            <div className="flex items-center">
              <FaTag className="mr-1" />
              {article.category}
            </div>
          </div>

          <h3 className="text-lg font-bold mb-2 line-clamp-2 leading-tight">
            {article.title}
          </h3>

          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 flex-1">
            {article.description}
          </p>

          <div className="mt-4">
            <span className="text-primary font-semibold text-sm hover:underline">
              Read More →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
