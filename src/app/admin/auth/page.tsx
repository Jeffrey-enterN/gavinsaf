'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAdminAuth } from '@/context/AdminAuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function AdminAuthPage() {
  const [password, setPassword] = useState('');
  const { login } = useAdminAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network delay
    setTimeout(() => {
      if (login(password)) {
        toast({
          title: 'Success',
          description: 'Access granted. Welcome back!',
        });
        router.push('/admin');
      } else {
        toast({
          variant: 'destructive',
          title: 'Access Denied',
          description: 'Incorrect password. Please try again.',
        });
        setIsLoading(false);
      }
    }, 500);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
            <Link href="/" className="font-bold text-2xl text-primary font-headline">
                YOU CONTROL GAVIN'S DESTINY
            </Link>
        </div>
        <Card className="border-2">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold font-headline uppercase text-primary">Admin Portal Access</CardTitle>
            <CardDescription>Please enter the password to continue.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  required
                  className="text-base"
                />
              </div>
              <Button type="submit" className="w-full font-bold uppercase" disabled={isLoading}>
                {isLoading ? 'Verifying...' : 'Authenticate'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
