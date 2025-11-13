import Link from 'next/link';
import { Newspaper, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <div className="p-2 bg-primary text-primary-foreground rounded-lg">
            <Newspaper className="h-6 w-6" />
          </div>
          <span className="hidden sm:inline-block">Daily Poll Carousel</span>
        </Link>
        <nav className="ml-auto flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/admin">
              <Shield className="mr-2 h-4 w-4" />
              Admin
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
