import React from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import type { Stock } from '../types';

interface StockTickerProps {
  stocks: Stock[];
}

export default function StockTicker({ stocks }: StockTickerProps) {
  if (!stocks || stocks.length === 0) return null;

  return (
    <div className="w-full bg-white border border-stone-200 rounded-xl shadow-sm p-4 mb-8">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-stone-900 flex items-center">
          <DollarSign size={16} className="mr-1" /> Market Overview (INR)
        </h3>
        <span className="text-xs text-stone-500">Live Updates</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stocks.map(stock => {
          const isPositive = stock.change >= 0;
          return (
            <div key={stock.symbol} className="p-3 bg-stone-50 rounded-lg border border-stone-100 flex flex-col justify-between">
              <div className="text-xs font-medium text-stone-500 mb-1">{stock.name}</div>
              <div className="text-lg font-bold text-stone-900">₹{stock.price.toFixed(2)}</div>
              <div className={`flex items-center text-xs font-medium mt-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {isPositive ? <TrendingUp size={12} className="mr-1" /> : <TrendingDown size={12} className="mr-1" />}
                {isPositive ? '+' : ''}{stock.change.toFixed(2)} ({stock.percentChange.toFixed(2)}%)
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
