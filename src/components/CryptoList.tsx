import { useEffect, useState } from 'react';
import { Coin } from '../types/crypto';
import { getTopCoins } from '../services/coinGeckoApi';

export default function CryptoList() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const fetchCoins = async () => {
    try {
      setError(null);
      const data = await getTopCoins(10);
      setCoins(data);
      setLastUpdated(new Date());
      setLoading(false);
    } catch (err: any) {
      const errorMessage = err.message?.includes('429')
        ? 'Rate limit exceeded. CoinGecko allows 30 calls/minute. Please wait a minute and try again.'
        : 'Failed to fetch cryptocurrency data. Please try again later.';
      setError(errorMessage);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoins();

    // Auto-refresh every 60 seconds
    const interval = setInterval(() => {
      fetchCoins();
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen px-4">
        <div className="bg-red-900/20 border border-red-500 text-red-200 px-6 py-6 rounded-lg max-w-md">
          <h2 className="text-xl font-bold mb-2">⚠️ Error</h2>
          <p className="mb-4">{error}</p>
          {error.includes('Rate limit') && (
            <p className="text-sm text-red-300 mb-4">
              💡 Tip: Avoid frequent refreshes. The app auto-updates every minute.
            </p>
          )}
          <button
            onClick={fetchCoins}
            className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) {
      return `$${(marketCap / 1e12).toFixed(2)}T`;
    } else if (marketCap >= 1e9) {
      return `$${(marketCap / 1e9).toFixed(2)}B`;
    } else if (marketCap >= 1e6) {
      return `$${(marketCap / 1e6).toFixed(2)}M`;
    }
    return formatPrice(marketCap);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-center mb-2">
          Top 10 Cryptocurrencies
        </h1>
        <p className="text-center text-slate-400 text-sm">
          Last updated: {lastUpdated.toLocaleTimeString()} • Auto-refreshes every minute
        </p>
      </div>

      <div className="overflow-x-auto bg-slate-800 rounded-lg shadow-xl">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Rank
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Coin
              </th>
              <th className="px-6 py-4 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">
                Price
              </th>
              <th className="px-6 py-4 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">
                24h Change
              </th>
              <th className="px-6 py-4 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">
                Market Cap
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {coins.map((coin) => (
              <tr
                key={coin.id}
                className="hover:bg-slate-700/50 transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-300">
                  {coin.market_cap_rank}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <img
                      src={coin.image}
                      alt={coin.name}
                      className="w-8 h-8 rounded-full mr-3"
                    />
                    <div>
                      <div className="text-sm font-medium text-white">
                        {coin.name}
                      </div>
                      <div className="text-xs text-slate-400 uppercase">
                        {coin.symbol}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium text-white">
                  {formatPrice(coin.current_price)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <span
                    className={
                      coin.price_change_percentage_24h >= 0
                        ? 'text-green-400'
                        : 'text-red-400'
                    }
                  >
                    {coin.price_change_percentage_24h >= 0 ? '↑' : '↓'}{' '}
                    {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-slate-300">
                  {formatMarketCap(coin.market_cap)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
