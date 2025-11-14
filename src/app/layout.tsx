import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';
import { cn } from '@/lib/utils';
import { Orbitron, Exo_2, Inconsolata } from 'next/font/google';
import BottomNav from '@/components/app/BottomNav';
import { FirebaseClientProvider } from '@/firebase';

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
});

const exo2 = Exo_2({
  subsets: ['latin'],
  variable: '--font-exo2',
});

const inconsolata = Inconsolata({
  subsets: ['latin'],
  variable: '--font-inconsolata',
});


export const metadata: Metadata = {
  title: "You Control Gavin's Destiny",
  description: 'Vote on daily questions and see what others think!',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={cn('min-h-screen bg-background font-body antialiased pb-16', orbitron.variable, exo2.variable, inconsolata.variable)} suppressHydrationWarning>
        <FirebaseClientProvider>
          {children}
          <BottomNav />
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
