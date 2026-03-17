import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Joanne Hippolyte Portfolio',
  description: 'Executive design leadership for AI, enterprise transformation, and category-defining digital experiences.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
