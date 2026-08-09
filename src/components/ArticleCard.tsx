import React from 'react';
import { ExternalLink, Clock, Tag } from 'lucide-react';
import type { Article } from '../types';

interface ArticleCardProps {
  key?: React.Key;
  article: Article;
  onRead: (article: Article) => void;
}

export default function ArticleCard({ article, onRead }: ArticleCardProps) {
  const handleClick = () => {
    onRead(article);
    window.open(article.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <article 
      className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden hover:shadow-md transition-shadow group flex flex-col h-full cursor-pointer"
      onClick={handleClick}
    >
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-stone-100 text-stone-800">
            {article.category}
          </span>
          <div className="flex items-center text-stone-400 text-xs">
            <Clock size={14} className="mr-1" />
            {article.date}
          </div>
        </div>
        
        <h2 className="text-xl font-semibold text-stone-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
          {article.title}
        </h2>
        
        <p className="text-stone-600 text-sm mb-4 line-clamp-3 flex-1">
          {article.summary}
        </p>
        
        <div className="mt-auto pt-4 border-t border-stone-100 flex items-center justify-between">
          <span className="text-xs font-medium text-stone-500 flex items-center">
            <Tag size={12} className="mr-1.5" />
            {article.source}
          </span>
          <div className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity flex items-center text-sm font-medium">
            Read full article <ExternalLink size={14} className="ml-1" />
          </div>
        </div>
      </div>
    </article>
  );
}
