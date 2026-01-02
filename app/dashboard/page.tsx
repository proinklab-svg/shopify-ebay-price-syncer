'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();
  const [shopifyConnected, setShopifyConnected] = useState(false);
  const [ebayConnected, setEbayConnected] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<string | null>(null);

  const handleConnectShopify = async () => {
    // Simulate API call
    setShopifyConnected(true);
  };

  const handleConnectEbay = async () => {
    // Simulate API call
    setEbayConnected(true);
  };

  const handleSync = async () => {
    setSyncing(true);
    try {
      const response = await fetch('/api/sync', { method: 'POST' });
      if (response.ok) {
        setLastSync(new Date().toLocaleString());
      }
    } catch (err) {
      console.error('Sync failed:', err);
    } finally {
      setSyncing(false);
    }
  };

  const handleLogout = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
          >
            Logout
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Shopify Connection</h2>
            <button
              onClick={handleConnectShopify}
              className={`w-full py-2 rounded-lg font-semibold transition ${
                shopifyConnected
                  ? 'bg-green-100 text-green-700 border-2 border-green-400'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {shopifyConnected ? '✓ Connected' : 'Connect Shopify'}
            </button>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">eBay Connection</h2>
            <button
              onClick={handleConnectEbay}
              className={`w-full py-2 rounded-lg font-semibold transition ${
                ebayConnected
                  ? 'bg-green-100 text-green-700 border-2 border-green-400'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {ebayConnected ? '✓ Connected' : 'Connect eBay'}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Price Sync</h2>
          <p className="text-gray-600 mb-4">
            Click the button below to sync your Shopify prices to eBay.
          </p>
          <button
            onClick={handleSync}
            disabled={!shopifyConnected || !ebayConnected || syncing}
            className="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {syncing ? 'Syncing...' : 'Sync Prices Now'}
          </button>
          {lastSync && (
            <p className="mt-4 text-gray-600">Last sync: {lastSync}</p>
          )}
        </div>
      </div>
    </div>
  );
}
