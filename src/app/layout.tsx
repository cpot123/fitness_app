import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Family Fitness Cockpit',
  description: 'Privates, verschlüsseltes Fitness- & Trainings-Dashboard für Papa & Sohn.',
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
