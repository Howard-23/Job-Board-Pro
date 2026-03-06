import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'JobBoard Pro - Find Your Dream Job',
  description: 'Discover thousands of job opportunities from top companies. Find your next career move with JobBoard Pro.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

