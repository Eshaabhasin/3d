import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'Interactive 3D Portfolio Engine',
  description:
    'An immersive 3D spatial timeline visualizing professional experience, tech stacks, and project analytics. Click any node to fly to it.',
  openGraph: {
    title: 'Interactive 3D Portfolio Engine',
    description: 'Fly through a 3D timeline of projects and experiences.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="bg-space-950 text-white antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
