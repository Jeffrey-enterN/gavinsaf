'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
} from '@/components/ui/alert-dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Inconsolata } from 'next/font/google';
import { cn } from '@/lib/utils';

const inconsolata = Inconsolata({
  subsets: ['latin'],
  variable: '--font-inconsolata',
});

const DECOY_PASSWORD = 'G@vin';

function BlinkingCursor() {
  return <span className="animate-blink">_</span>;
}

export default function DecoyAdminPage() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showMagicWord, setShowMagicWord] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      if (password === DECOY_PASSWORD) {
        setIsAuthenticated(true);
      } else {
        toast({
          variant: 'destructive',
          title: 'Access Denied',
          description: 'Incorrect password.',
        });
        setIsLoading(false);
      }
    }, 500);
  };

  useEffect(() => {
    if (isAuthenticated) {
      const timer = setTimeout(() => {
        setShowMagicWord(true);
      }, 10000); // 10 seconds

      return () => clearTimeout(timer);
    }
  }, [isAuthenticated]);

  if (isAuthenticated) {
    return (
      <>
        <div
          className={cn(
            'flex min-h-screen items-center justify-center bg-black text-green-500 font-mono text-4xl',
            inconsolata.variable
          )}
        >
          <div>
            ADMIN
            <BlinkingCursor />
          </div>
        </div>
        <AlertDialog open={showMagicWord} onOpenChange={setShowMagicWord}>
          <AlertDialogContent className="bg-black text-green-500 font-mono border-green-500/50">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-2xl">
                Ah! Ah! Ah!
              </AlertDialogTitle>
              <AlertDialogDescription className="text-green-500/80 pt-4 text-lg">
                You didn't say the magic word!
              </AlertDialogDescription>
            </AlertDialogHeader>
          </AlertDialogContent>
        </AlertDialog>
      </>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">Secure Access</CardTitle>
            <CardDescription>Enter password to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Authenticating...' : 'Enter'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
