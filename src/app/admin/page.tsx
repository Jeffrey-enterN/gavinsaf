
'use client';

import AdminPage from '@/components/app/AdminPage';
import { Card, CardDescription, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, limit, Timestamp } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import type { DailyQuestion, Sponsor, Poll } from '@/lib/types';
import { useMemo } from 'react';


export default function AdminDashboardPage() {
  const firestore = useFirestore();

  const questionsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(
        collection(firestore, 'daily_questions'),
        where('endDate', '>=', Timestamp.now()),
        limit(1)
    );
  }, [firestore]);

  const { data: questions, isLoading: isLoadingQuestions } = useCollection<DailyQuestion>(questionsQuery);
  const activeQuestion = useMemo(() => questions?.find(q => q.startDate.toDate() <= new Date()), [questions]);
  
  const sponsorQuery = useMemoFirebase(() => {
    if (!firestore || !activeQuestion?.sponsorId) return null;
    return query(
        collection(firestore, 'sponsors'), 
        where('id', '==', activeQuestion.sponsorId), 
        limit(1)
    );
  }, [firestore, activeQuestion]);

  const { data: sponsors, isLoading: isLoadingSponsors } = useCollection<Sponsor>(sponsorQuery);
  const sponsor = sponsors?.[0];

  const poll = useMemo<Poll | null>(() => {
    if (isLoadingQuestions) return null;
    
    const questionData = activeQuestion;
    let sponsorData = { name: '', url: '' };
    if (sponsor) {
        sponsorData.name = sponsor.name;
        sponsorData.url = sponsor.websiteUrl;
    }
    
    return {
        id: questionData?.id || 'new-poll',
        question: questionData?.questionText || "Should Gavin be kicked out so Chewie can have his room?",
        sponsor: sponsorData,
        options: [
            { text: 'Yes', votes: 0, label: questionData?.option1 || 'Kick Out Gavin!' },
            { text: 'No', votes: 0, label: questionData?.option2 || 'Kick Out the Dog!' },
        ],
        totalVotes: 0, // Vote counts are handled on the main page
    };
  }, [activeQuestion, sponsor, isLoadingQuestions]);

  const isLoading = isLoadingQuestions || isLoadingSponsors;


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
             <AdminPage poll={{
                id: 'new-poll',
                question: "Should Gavin be kicked out so Chewie can have his room?",
                sponsor: { name: '', url: '' },
                options: [
                    { text: 'Yes', votes: 0, label: 'Kick Out Gavin!' },
                    { text: 'No', votes: 0, label: 'Kick Out the Dog!' },
                ],
                totalVotes: 0,
            }} />
          )}
        </div>
      </main>
    </div>
  );
}
