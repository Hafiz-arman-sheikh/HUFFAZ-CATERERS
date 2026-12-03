import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Huffaz Caterers | Taste the Joy',
  description: 'Premium wedding, corporate and private event catering in Karachi.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
