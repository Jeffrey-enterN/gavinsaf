
'use client';

import AdminPage from '@/components/app/AdminPage';
import { Card, CardDescription, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useFirestore } from '@/firebase';
import { collection, query, where, limit, getDocs } from 'firebase/firestore';
import { useState, useEffect } from 'react';
import type { DailyQuestion, Sponsor, Poll } from '@/lib/types';


export default function AdminDashboardPage() {
  const [poll, setPoll] = useState<Poll | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const firestore = useFirestore();

  useEffect(() => {
    if (!firestore) return;

    const fetchDailyQuestionAndSponsor = async () => {
      setIsLoading(true);
      try {
        const now = new Date();
        const q = query(
          collection(firestore, 'daily_questions'),
          where('endDate', '>=', now),
          limit(10) // fetch more to filter on client
        );

        const querySnapshot = await getDocs(q);
        const activeQuestions = querySnapshot.docs
          .map(doc => ({ id: doc.id, ...doc.data() } as DailyQuestion))
          .filter(q => q.startDate.toDate() <= now);
        
        let questionData: DailyQuestion | undefined = activeQuestions.length > 0 ? activeQuestions[0] : undefined;
        let sponsorData: { name: string, url: string } = { name: '', url: '' };
        
        if (questionData && questionData.sponsorId) {
           const sponsorQuery = query(collection(firestore, 'sponsors'), where('id', '==', questionData.sponsorId), limit(1));
           const sponsorSnapshot = await getDocs(sponsorQuery);
           if(!sponsorSnapshot.empty) {
              const sponsorDoc = sponsorSnapshot.docs[0].data() as Sponsor;
              sponsorData.name = sponsorDoc.name;
              sponsorData.url = sponsorDoc.websiteUrl;
           }
        }
        
        setPoll({
            id: questionData?.id || 'new-poll',
            question: questionData?.questionText || "Should Gavin be kicked out so Chewie can have his room?",
            sponsor: sponsorData,
            options: [
                { text: 'Yes', votes: 0, label: questionData?.option1 || 'Kick Out Gavin!' },
                { text: 'No', votes: 0, label: questionData?.option2 || 'Kick Out the Dog!' },
            ],
            totalVotes: 0, // Vote counts are handled on the main page
        });

      } catch (error) {
        console.error("Error fetching daily question for admin:", error);
        setPoll(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDailyQuestionAndSponsor();
  }, [firestore]);


  if (isLoading) {
      return <div className="flex min-h-screen items-center justify-center">Loading admin dashboard...</div>
  }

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
          {poll ? (
            <AdminPage poll={poll} />
          ) : (
            <Card>
                <CardContent className="p-6">
                    <p>There was an issue loading poll data. You can still create a new one using the form.</p>
                </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
