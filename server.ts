import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });

  app.post("/api/news", async (req, res) => {
    try {
      // Mock data to provide general news randomly and Indian stock market updates in INR
      const mockArticles = [
        {
          title: "Global Markets Rally on Positive Economic Data",
          summary: "Stock markets around the world saw significant gains today following better-than-expected economic reports.",
          url: "https://news.google.com/search?q=Global+Markets",
          source: "Financial Times",
          category: "Finance",
          date: new Date().toISOString().split('T')[0]
        },
        {
          title: "New Electric Vehicle Breaks Range Record",
          summary: "A leading automaker has unveiled a new EV capable of traveling over 600 miles on a single charge.",
          url: "https://news.google.com/search?q=Electric+Vehicles",
          source: "Auto World",
          category: "Automotive",
          date: new Date().toISOString().split('T')[0]
        },
        {
          title: "Major Breakthrough in Renewable Energy Storage",
          summary: "Scientists have developed a new battery technology that could revolutionize how we store solar and wind power.",
          url: "https://news.google.com/search?q=Renewable+Energy",
          source: "Science Daily",
          category: "Environment",
          date: new Date().toISOString().split('T')[0]
        },
        {
          title: "Upcoming Sports Tournament Schedule Announced",
          summary: "Fans are gearing up for the summer as the official dates for the international championship are released.",
          url: "https://news.google.com/search?q=Sports",
          source: "Sports Network",
          category: "Sports",
          date: new Date().toISOString().split('T')[0]
        },
        {
          title: "New Culinary Trends Taking Over City Restaurants",
          summary: "Local chefs are experimenting with fusion cuisines, creating unique dining experiences.",
          url: "https://news.google.com/search?q=Food+Trends",
          source: "Foodie Mag",
          category: "Lifestyle",
          date: new Date().toISOString().split('T')[0]
        },
        {
          title: "Space Exploration Mission Reaches New Milestone",
          summary: "The latest probe has successfully sent back high-resolution images from the edge of the solar system.",
          url: "https://news.google.com/search?q=Space+Exploration",
          source: "Space.com",
          category: "Science",
          date: new Date().toISOString().split('T')[0]
        },
        {
          title: "Tech Giants Announce New Cybersecurity Initiatives",
          summary: "Major technology companies have pledged to improve global cybersecurity infrastructure.",
          url: "https://news.google.com/search?q=Cybersecurity",
          source: "Tech Observer",
          category: "Technology",
          date: new Date().toISOString().split('T')[0]
        },
        {
          title: "Advancements in Quantum Computing Reported",
          summary: "Researchers achieve new stability levels in quantum bits, bringing practical quantum computers closer.",
          url: "https://news.google.com/search?q=Quantum+Computing",
          source: "Tech Journal",
          category: "Technology",
          date: new Date().toISOString().split('T')[0]
        }
      ];

      const mockStocks = [
        { symbol: "RELIANCE", name: "Reliance Ind.", price: 2950.45, change: 15.20, percentChange: 0.52 },
        { symbol: "TCS", name: "Tata Consultancy", price: 3890.10, change: -25.40, percentChange: -0.65 },
        { symbol: "HDFCBANK", name: "HDFC Bank", price: 1645.80, change: 12.30, percentChange: 0.75 },
        { symbol: "INFY", name: "Infosys", price: 1420.50, change: 8.90, percentChange: 0.63 },
        { symbol: "ICICIBANK", name: "ICICI Bank", price: 1080.25, change: 5.60, percentChange: 0.52 },
        { symbol: "SBIN", name: "State Bank of India", price: 765.30, change: 4.10, percentChange: 0.54 },
        { symbol: "BHARTIARTL", name: "Bharti Airtel", price: 1140.75, change: -8.20, percentChange: -0.71 },
      ];

      // Randomize articles to simulate daily changing news on refresh
      const shuffledArticles = mockArticles.sort(() => 0.5 - Math.random()).slice(0, 6);
      
      // Randomize stocks slightly to simulate live market data
      const dynamicStocks = mockStocks.map(stock => {
        const volatility = (Math.random() * 2) - 1; // random between -1 and 1
        const newChange = stock.change + volatility;
        const newPrice = stock.price + volatility;
        const newPercentChange = (newChange / (newPrice - newChange)) * 100;
        return {
          ...stock,
          price: parseFloat(newPrice.toFixed(2)),
          change: parseFloat(newChange.toFixed(2)),
          percentChange: parseFloat(newPercentChange.toFixed(2))
        };
      }).sort(() => 0.5 - Math.random()).slice(0, 5);

      // Simulate a small network delay
      await new Promise(resolve => setTimeout(resolve, 600));

      res.json({ articles: shuffledArticles, stocks: dynamicStocks, isMock: true });
    } catch (error: any) {
      console.error("API Error:", error.message);
      res.status(500).json({ error: "Failed to generate news" });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
