# Crypto Price Tracker

A real-time cryptocurrency price tracker that displays the top 10 cryptocurrencies by market capitalization using the CoinGecko API.

## Features

- 📊 Real-time price tracking for top 10 cryptocurrencies
- 💰 Market cap display
- 📈 24-hour price change percentage (color-coded)
- 🔄 Auto-refresh every 60 seconds
- 🎨 Modern, responsive UI with Tailwind CSS
- ⚡ Built with React, TypeScript, and Vite

## Tech Stack

- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **API:** CoinGecko API (Free Tier)

## Project Structure

```
coinTest/
├── src/
│   ├── components/
│   │   └── CryptoList.tsx       # Main component displaying crypto table
│   ├── services/
│   │   └── coinGeckoApi.ts      # API service for CoinGecko
│   ├── types/
│   │   └── crypto.ts            # TypeScript interfaces
│   ├── App.tsx                   # Main App component
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Global styles with Tailwind directives
├── public/                       # Static assets
├── index.html                    # HTML template
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── tailwind.config.js            # Tailwind config
├── vite.config.ts               # Vite config
└── start.md                     # This file
```

## CoinGecko API Details

### Endpoint Used
```
https://api.coingecko.com/api/v3/coins/markets
```

### Parameters
- `vs_currency=usd` - Display prices in USD
- `order=market_cap_desc` - Sort by market cap (highest first)
- `per_page=10` - Limit to top 10 coins
- `page=1` - First page of results
- `sparkline=false` - No sparkline data

### Rate Limits (Free Tier)
- **30 calls per minute**
- This app makes 1 call per minute (auto-refresh), well within the limit
- No API key required for the free tier

### Data Fields Retrieved
- `id` - Coin identifier
- `symbol` - Coin symbol (BTC, ETH, etc.)
- `name` - Full coin name
- `image` - Coin logo URL
- `current_price` - Current price in USD
- `market_cap` - Total market capitalization
- `market_cap_rank` - Ranking by market cap
- `price_change_percentage_24h` - 24-hour price change percentage

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## How It Works

1. **Data Fetching**: The `getTopCoins()` function in `src/services/coinGeckoApi.ts` fetches data from CoinGecko API
2. **Auto-Refresh**: `useEffect` hook sets up a 60-second interval to automatically refresh data
3. **State Management**: React useState manages coins data, loading state, and error state
4. **Display**: CryptoList component renders a responsive table with:
   - Rank badge
   - Coin logo and name
   - Current price (formatted as USD)
   - 24h change (green for positive, red for negative)
   - Market cap (formatted with K/M/B/T suffixes)

## Styling

The app uses Tailwind CSS with a dark theme:
- Background: Slate-900
- Cards: Slate-800
- Accent colors: Blue for loading, Green/Red for price changes
- Responsive design that works on mobile and desktop

## Future Enhancements

Potential features to add:
- Search/filter functionality
- Detailed coin view with charts
- Favorite coins
- Price alerts
- Multiple currency support
- Historical data visualization
- Sorting by different columns

## License

MIT

## API Attribution

Powered by [CoinGecko API](https://www.coingecko.com/en/api)
