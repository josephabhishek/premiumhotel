import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Lumire Hotel & Resort | Where Luxury Meets Elegance',
  description: 'Experience refined luxury at Lumire Hotel & Resort. Discover our world-class accommodations, exquisite dining, and transcendent wellness experiences.',
  openGraph: {
    title: 'Lumire Hotel & Resort | Where Luxury Meets Elegance',
    description: 'Experience refined luxury at Lumire Hotel & Resort.',
    images: [
      {
        url: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1920',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
