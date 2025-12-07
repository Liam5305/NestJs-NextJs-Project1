import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Game Collection Tracker',
  description: 'Track your gaming journey',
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