
'use client';

import { useState, useEffect, useMemo } from 'react';
import { PhotoCarousel } from '@/components/app/PhotoCarousel';
import PollDisplay from '@/components/app/PollDisplay';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import type { Poll } from '@/lib/types';
import { getPoll } from '@/app/actions';

// Mock data for previous votes
const previousVotes = [
    {
      date: 'May 15, 2025',
      title: 'Fortnite Skills Assessment',
      question: 'Is Gavin bad at Fortnite?',
      results: 'Yes: 81,663 vs No: 3',
      verdict: 'Verdict: Gavin is literally the worst.',
    },
    {
      date: 'June 1, 2025',
      title: 'Grounding Assessment',
      question: 'Should Gavin be grounded for not washing the dishes?',
      results: 'Yes: 96,721 vs No: 12',
      verdict: 'Grounding authorized',
    },
    {
      date: 'June 15, 2025',
      title: 'Celebration Or Bust',
      question: "Should we just skip celebrating Gavin's birthday this year?",
      results: 'Yes: 102,552 vs No: 1,318',
      verdict: "Looks like you aren't getting older.",
    },
    {
      date: 'July 1, 2025',
      title: 'Cool Dude',
      question: 'Is Gavin a dork or what?',
      results: 'Yes: 106,339 vs What?: 443',
      verdict: 'NERD ALERT',
    },
    {
      date: 'July 15, 2025',
      title: 'Coming Soon',
      question: 'Should Gavin have to reenact a dramatic movie trailer every time someone says his name?',
      results: 'Yes: 102,443 vs No: 6,875',
      verdict: 'Coming soon to a living room near you...',
    },
    {
      date: 'August 1, 2025',
      title: 'Tennis Practice',
      question: 'Should Gavin be used as target practice for a tennis serving machine?',
      results: 'Yes: 119,382 vs No: 2',
      verdict: 'Love Means Nothing',
    },
    {
      date: 'August 15, 2025',
      title: 'Lego Time',
      question: 'Should Gavin have to build a lego statue in honor of each cat that is at least 100 feet tall?',
      results: 'Yes: 101,885 vs No: 16,223',
      verdict: 'Get the bricks!',
    },
    {
      date: 'September 1, 2025',
      title: 'Lego Lego',
      question: 'Should Gavin have to break the world record for the longest sprint across Lego bricks before he can have any electronic device?',
      results: 'Yes: 105,448 vs No: 12,301',
      verdict: 'There are lots of Amish communities...',
    },
    {
      date: 'September 15, 2025',
      title: "He's Mentioned Where???",
      question: "Would Gavin's name have been included in the Epstein file?",
      results: 'Yes: 23,481,229 vs No: 67',
      verdict: '',
    },
    {
      date: 'October 1, 2025',
      title: 'TREATS!',
      question: 'Should Gavin be gifted a bag of candy?',
      results: 'Yes: 21 vs No: 121,318',
      verdict: 'Avoid Diabetes, Gavin',
    },
    {
      date: 'October 15, 2025',
      title: 'Ring the Bell',
      question: 'Should Gavin be forced to be a personal butler for our cats?',
      results: 'Yes: 89,412 vs No: 12,315',
      verdict: 'The cats need you attention.',
    },
    {
      date: 'November 1, 2025',
      title: 'Birthday',
      question: "Will Gavin probably ruin his dad's birthday by eating all the birthday cake?",
      results: 'Yes: 565,321 vs No: 1',
      verdict: "That's Not Your Cake!",
    },
  ];

export default function Home() {
  const [poll, setPoll] = useState<Poll | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchPoll() {
      setIsLoading(true);
      const pollData = await getPoll();
      setPoll(pollData);
      setIsLoading(false);
    }
    fetchPoll();
  }, []);


  if (isLoading) {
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
            <div className="space-y-6">
              {previousVotes.map((vote, index) => (
                <div key={index}>
                  <p className="text-sm font-bold text-primary">{vote.date} | {vote.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{vote.question}</p>
                  <p className="text-xs text-primary/80">{vote.results}</p>
                  {vote.verdict && <p className="text-xs font-semibold text-muted-foreground">{vote.verdict}</p>}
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
