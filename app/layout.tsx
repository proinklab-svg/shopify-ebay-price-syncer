import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Shopify-eBay Price Syncer',
  description: 'Automatically sync product prices from Shopify to eBay',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
