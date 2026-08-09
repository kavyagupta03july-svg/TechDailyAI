import React, { useState, useEffect, useCallback } from 'react';
import Layout from './components/Layout';
import ArticleCard from './components/ArticleCard';
import HistoryModal from './components/HistoryModal';
import StockTicker from './components/StockTicker';
import type { Article, Stock } from './types';
import { RefreshCw, Loader2, AlertCircle } from 'lucide-react';

export default function App() {
  const [history, setHistory] = useState<string[]>(() => {
    const saved = localStorage.getItem('techdaily_history');
    return saved ? JSON.parse(saved) : [];
  });

  const [articles, setArticles] = useState<Article[]>([]);
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearch, setActiveSearch] = useState('');

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('techdaily_history', JSON.stringify(history));
  }, [history]);

  const fetchNews = useCallback(async (query: string = '') => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('/api/news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          readingHistory: history,
          searchQuery: query
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch news');
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      
      setArticles(data.articles || []);
      if (data.stocks) {
        setStocks(data.stocks);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching news.');
    } finally {
      setLoading(false);
    }
  }, [history]);

  // Initial fetch
  useEffect(() => {
    fetchNews();
  }, []);

  const handleSearch = (query: string) => {
    setActiveSearch(query);
    fetchNews(query);
  };

  const handleRefresh = () => {
    fetchNews(activeSearch);
  };

  const handleArticleRead = (article: Article) => {
    // Add to history if not already there, keep last 50
    setHistory(prev => {
      const newHistory = [article.title, ...prev.filter(t => t !== article.title)].slice(0, 50);
      return newHistory;
    });
  };

  return (
    <Layout
      onSearch={handleSearch}
      onOpenHistory={() => setIsHistoryOpen(true)}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
    >
      <StockTicker stocks={stocks} />
      
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-stone-900 tracking-tight">
            {activeSearch ? `Search: ${activeSearch}` : 'Your Daily Briefing'}
          </h2>
          <p className="text-stone-500 mt-2">
            {activeSearch 
              ? 'Real-time results for your query.'
              : 'Top stories from around the world today.'}
          </p>
        </div>
        
        <button 
          onClick={handleRefresh}
          disabled={loading}
          className="flex items-center px-4 py-2 bg-white border border-stone-200 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50 transition-colors shadow-sm cursor-pointer"
        >
          <RefreshCw size={16} className={`mr-2 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-8 flex items-start">
          <AlertCircle size={20} className="mr-3 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-medium">Failed to load news</h3>
            <p className="text-sm mt-1 text-red-600">{error}</p>
          </div>
        </div>
      )}

      {loading ? (
        <div className="py-24 flex flex-col items-center justify-center text-stone-400 space-y-4">
          <Loader2 size={40} className="animate-spin text-stone-900" />
          <p className="font-medium animate-pulse">Curating your news feed...</p>
        </div>
      ) : articles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <ArticleCard 
              key={index} 
              article={article} 
              onRead={handleArticleRead} 
            />
          ))}
        </div>
      ) : (
        !error && (
          <div className="text-center py-24 text-stone-500">
            <p className="text-lg font-medium text-stone-900 mb-2">No articles found</p>
            <p>Try adjusting your search query.</p>
          </div>
        )
      )}

      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onClearHistory={() => setHistory([])}
      />
    </Layout>
  );
}
