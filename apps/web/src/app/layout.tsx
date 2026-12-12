import type { Metadata } from 'next';
import '@fontsource/arimo/400.css';
import '@fontsource/arimo/700.css';
import '@fontsource-variable/inter';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'PaySplit | Salary partitions with financial clarity',
  description: 'Automate your salary partitions and bring clarity to every payday.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-inter text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
