import React from 'react';
import { Search, BookOpen } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  onSearch: (query: string) => void;
  onOpenHistory: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Layout({ 
  children, 
  onSearch, 
  onOpenHistory,
  searchQuery,
  setSearchQuery
}: LayoutProps) {
  
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900 font-sans">
      <header className="bg-white border-b border-stone-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onSearch('')}>
            <div className="bg-stone-900 text-white p-1.5 rounded">
              <BookOpen size={24} strokeWidth={2.5} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-stone-900">TechDaily News</h1>
          </div>
          
          <div className="flex-1 max-w-xl mx-8 hidden md:block">
            <form onSubmit={handleSearchSubmit} className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400 group-focus-within:text-stone-900 transition-colors">
                <Search size={18} />
              </div>
              <input
                type="text"
                placeholder="Search topics, companies, or recent news..."
                className="block w-full pl-10 pr-3 py-2 border border-stone-200 rounded-lg bg-stone-50 text-sm placeholder-stone-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-stone-900 focus:border-stone-900 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={onOpenHistory}
              className="text-stone-500 hover:text-stone-900 transition-colors flex items-center space-x-1"
              title="Reading History"
            >
              <BookOpen size={20} />
              <span className="hidden sm:inline text-sm font-medium">History</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {children}
      </main>

      <footer className="bg-stone-900 text-stone-400 py-8 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm">
          <div className="flex justify-center space-x-2 items-center mb-4 text-stone-300">
            <BookOpen size={20} />
            <span className="font-semibold text-lg tracking-tight">TechDaily News</span>
          </div>
          <p className="mb-2">Curated real-time top stories and financial updates.</p>
          <p>© {new Date().getFullYear()} TechDaily News.</p>
        </div>
      </footer>
    </div>
  );
}
