import AdminPage from '@/components/app/AdminPage';
import { getPoll } from '@/app/actions';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import MessageApproval from '@/components/app/MessageApproval';

export default async function AdminDashboardPage() {
  const poll = await getPoll();

  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground">
       <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-card/80 backdrop-blur-sm">
         <div className="container flex h-16 items-center">
            <Link href="/" className="font-bold text-lg text-primary">
                YOU CONTROL GAVIN'S DESTINY
            </Link>
            <nav className="ml-auto">
                <Button variant="ghost" asChild>
                    <Link href="/">
                        Back to Poll
                    </Link>
                </Button>
            </nav>
         </div>
       </header>
      <main className="flex-1 p-4 md:p-8">
        <div className="mx-auto grid max-w-6xl gap-8">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-3xl font-bold font-headline uppercase text-primary">Admin Dashboard</CardTitle>
              <CardDescription>Manage your daily polls and get AI-powered suggestions.</CardDescription>
            </CardHeader>
          </Card>
          <AdminPage currentQuestion={poll.question} />
          <MessageApproval />
        </div>
      </main>
    </div>
  );
}
