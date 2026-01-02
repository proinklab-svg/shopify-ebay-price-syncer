'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Shopify → eBay Price Syncer
        </h1>
        <p className="text-xl text-gray-700 mb-8">
          Automatically sync product prices from Shopify to eBay listings.
          Simple, fast, and monetized.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/login"
            className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Login
          </Link>
          <Link
            href="#features"
            className="px-8 py-3 bg-white text-indigo-600 rounded-lg font-semibold border-2 border-indigo-600 hover:bg-indigo-50 transition"
          >
            Learn More
          </Link>
        </div>
      </div>
      <div id="features" className="mt-20 max-w-4xl grid md:grid-cols-3 gap-8 w-full">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-3">🔗 Easy Connect</h3>
          <p className="text-gray-600">Connect your Shopify and eBay accounts in minutes.</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-3">⚡ Real-time Sync</h3>
          <p className="text-gray-600">Prices update instantly across all your listings.</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-3">💰 Affordable</h3>
          <p className="text-gray-600">$9/month with a 7-day free trial. No setup fees.</p>
        </div>
      </div>
    </div>
  );
}
