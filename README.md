# Crypto Price Tracker 📊

A real-time cryptocurrency price tracker that displays the top 10 cryptocurrencies by market capitalization using the CoinGecko API.

![React](https://img.shields.io/badge/React-18.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)
![Vite](https://img.shields.io/badge/Vite-6.0-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-cyan)

## Features

- 📊 Real-time price tracking for top 10 cryptocurrencies
- 💰 Market cap display with formatted values (K/M/B/T)
- 📈 24-hour price change percentage (color-coded green/red)
- 🔄 Auto-refresh every 60 seconds
- 🎨 Modern, responsive UI with dark theme
- ⚡ Built with React, TypeScript, and Vite

## Demo

The app displays:
- **Rank** - Market cap ranking
- **Coin Info** - Logo, name, and symbol
- **Current Price** - In USD
- **24h Change** - Percentage change with visual indicators
- **Market Cap** - Total market capitalization

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **CoinGecko API** - Cryptocurrency data (Free tier)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/crypto-price-tracker.git
cd crypto-price-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## API Information

This app uses the [CoinGecko API](https://www.coingecko.com/en/api) free tier:
- **Endpoint**: `/api/v3/coins/markets`
- **Rate Limit**: 30 calls per minute
- **No API key required** for basic usage
- **Auto-refresh**: Every 60 seconds (well within rate limits)

## Project Structure

```
coinTest/
├── src/
│   ├── components/
│   │   └── CryptoList.tsx       # Main component
│   ├── services/
│   │   └── coinGeckoApi.ts      # API service
│   ├── types/
│   │   └── crypto.ts            # TypeScript interfaces
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## License

MIT

## Acknowledgments

- Powered by [CoinGecko API](https://www.coingecko.com/en/api)
- Built with [Vite](https://vitejs.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
