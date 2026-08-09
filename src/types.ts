export interface Article {
  title: string;
  summary: string;
  url: string;
  source: string;
  category: string;
  date: string;
}

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  percentChange: number;
}

export interface UserPreferences {
  topics: string[];
  readingHistory: string[];
}
