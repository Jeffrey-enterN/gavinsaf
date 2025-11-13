'use client';

import Link from 'next/link';
import { Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';

export default function BottomNav() {
  const pathname = usePathname();

  // Don't show on the admin page itself or the auth page for it
  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="fixed bottom-0 left-0 z-50 w-full border-t border-primary/20 bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-end">
        <nav>
          <Button variant="ghost" asChild>
            <Link href="/admin/auth">
              <Shield className="mr-2 h-4 w-4" />
              Admin Portal
            </Link>
          </Button>
        </nav>
      </div>
    </footer>
  );
}
