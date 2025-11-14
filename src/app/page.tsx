'use client';

import { useState, useEffect } from 'react';
import { PhotoCarousel } from '@/components/app/PhotoCarousel';
import PollDisplay from '@/components/app/PollDisplay';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { useFirestore, useCollection, useAuth, useUser } from '@/firebase';
import { collection, query, where, limit, getDocs } from 'firebase/firestore';
import type { DailyQuestion, Sponsor } from '@/lib/types';
import { initiateAnonymousSignIn } from '@/firebase';

// Mock data for previous votes
const previousVotes = [
  { date: 'May 21', title: 'Fortnite Skills Assessment', description: 'Is Gavin bad at Fortnite? 8,102 yes, 120 no. Verdict: literally the worst.' },
  { date: 'May 22', title: 'Grounding Protocol', description: 'Should Gavin be grounded for wash odyssey? 8,094 yes, 414 no. Grounding authorized.' },
  { date: 'May 23', title: 'Coolness Evaluation', description: 'Is Gavin a dork or what? 888 yes, 1700 no. Cool status: contact.' },
];

export default function Home() {
  const [dailyQuestion, setDailyQuestion] = useState<DailyQuestion | null>(null);
  const [sponsor, setSponsor] = useState<Sponsor | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  
  useEffect(() => {
    if (!isUserLoading && !user) {
      initiateAnonymousSignIn(auth);
    }
  }, [isUserLoading, user, auth]);

  useEffect(() => {
    if (!firestore) return;

    const fetchDailyQuestion = async () => {
      setIsLoading(true);
      try {
        const now = new Date();
        const q = query(
          collection(firestore, 'daily_questions'),
          where('endDate', '>=', now),
          limit(10) // Fetch more to filter on client
        );

        const querySnapshot = await getDocs(q);
        const activeQuestions = querySnapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as DailyQuestion))
            .filter(q => q.startDate.toDate() <= now);

        if (activeQuestions.length > 0) {
          const questionData = activeQuestions[0];
          setDailyQuestion(questionData);

          // Fetch sponsor if there's a sponsorId
          if (questionData.sponsorId) {
            const sponsorQuery = query(collection(firestore, 'sponsors'), where('id', '==', questionData.sponsorId), limit(1));
            const sponsorSnapshot = await getDocs(sponsorQuery);
            if(!sponsorSnapshot.empty) {
                const sponsorDoc = sponsorSnapshot.docs[0];
                setSponsor({ id: sponsorDoc.id, ...sponsorDoc.data() } as Sponsor)
            } else {
                setSponsor(null);
            }
          } else {
            setSponsor(null);
          }

        } else {
          setDailyQuestion(null);
          setSponsor(null);
        }
      } catch (error) {
        console.error("Error fetching daily question:", error);
        setDailyQuestion(null);
        setSponsor(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDailyQuestion();
  }, [firestore]);
  
  const votesCollectionRef = dailyQuestion ? collection(firestore, 'daily_questions', dailyQuestion.id, 'votes') : null;
  const { data: votes, isLoading: votesLoading } = useCollection(votesCollectionRef);

  const poll = dailyQuestion && votes ? {
    question: dailyQuestion.questionText,
    sponsor: sponsor || { name: 'No Sponsor', url: '#' },
    options: [
        { text: dailyQuestion.option1, votes: votes.filter(v => v.voteOption === 1).length, label: dailyQuestion.option1 },
        { text: dailyQuestion.option2, votes: votes.filter(v => v.voteOption === 2).length, label: dailyQuestion.option2 },
    ],
    totalVotes: votes.length,
    id: dailyQuestion.id,
  } : null;

  if (isLoading || isUserLoading) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>
  }

  return (
    <main className="flex min-h-screen w-full flex-col items-center gap-8 p-4 md:p-8">
      <div className="w-full max-w-4xl text-center">
        <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary uppercase" style={{ textShadow: '0 0 10px hsl(var(--primary))' }}>You Control</h1>
        <h2 className="font-headline text-5xl md:text-7xl font-bold text-primary uppercase" style={{ textShadow: '0 0 10px hsl(var(--primary))' }}>Gavin's Destiny</h2>
        <p className="mt-4 text-sm text-muted-foreground">GavinSucksAtFortnite is an opportunity for community-driven outcomes that will have a tremendous impact on Gavin's life in a permanent regard. Check back daily for new votes that will determine his fate.</p>
      </div>

      <div className="w-full max-w-4xl">
        {poll && poll.sponsor && poll.sponsor.name !== 'No Sponsor' && (
            <Card className="mb-8 border-2 bg-card/80">
                <CardContent className="p-4 text-center">
                    <p className="text-xs text-primary mb-1">Sponsored by</p>
                    <Link href={poll.sponsor.url} target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-primary hover:underline">
                        {poll.sponsor.name}
                    </Link>
                </CardContent>
            </Card>
        )}
        <PhotoCarousel />
      </div>

      <div className="w-full max-w-4xl">
        {poll && <PollDisplay initialPoll={poll} />}
        {!poll && !isLoading && (
            <Card className="w-full border-2 bg-card/80">
                <CardHeader>
                    <CardTitle className="text-2xl md:text-3xl font-bold text-center font-headline uppercase text-primary">No Active Poll</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-center text-muted-foreground">There is no active poll right now. Please check back later!</p>
                </CardContent>
            </Card>
        )}
      </div>
      
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-2 bg-card/80">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-primary uppercase">Previous Votes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {previousVotes.map((vote, index) => (
                <div key={index}>
                  <p className="text-sm font-bold text-primary">{vote.date} | {vote.title}</p>
                  <p className="text-xs text-muted-foreground">{vote.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="border-2 bg-card/80">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-primary uppercase">Mission Briefing</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Return daily for new scenarios involving Gavin and Luke Skywhisker. All missions require public vote for authorization.
                <Link href="/admin/auth" className="text-xs text-background/50 hover:text-primary/50 transition-colors"> Authorized personnel only.</Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
