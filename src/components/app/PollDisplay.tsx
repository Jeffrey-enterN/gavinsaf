'use client';

import { useFormStatus } from 'react-dom';
import type { Poll } from '@/lib/types';
import { registerVote } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import ResultsChart from './ResultsChart';
import { ThumbsDown, ThumbsUp } from 'lucide-react';

interface PollDisplayProps {
  initialPoll: Poll;
}

function VoteButton({ optionText, children }: { optionText: string, children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      name="option"
      value={optionText}
      className="w-full text-lg py-6 transition-all duration-300 transform active:scale-95"
      variant={optionText.toLowerCase().includes('yes') ? 'default' : 'secondary'}
      disabled={pending}
    >
      {pending ? 'Voting...' : children}
    </Button>
  );
}


export default function PollDisplay({ initialPoll }: PollDisplayProps) {
  return (
    <Card className="w-full shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="text-2xl md:text-3xl font-bold text-center font-headline leading-tight">
          {initialPoll.question}
        </CardTitle>
        <CardDescription className="text-center pt-2">
          Cast your vote! You can vote as many times as you like.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
          <form action={registerVote} className="flex flex-col gap-4">
            <VoteButton optionText="Yes">
              <ThumbsUp className="mr-2" /> Yes
            </VoteButton>
            <VoteButton optionText="No">
               <ThumbsDown className="mr-2" /> No
            </VoteButton>
          </form>
          <div className="relative">
             <div className="absolute -left-4 top-0 bottom-0 w-px bg-border hidden md:block" />
             <ResultsChart poll={initialPoll} />
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <p className="text-sm text-muted-foreground w-full text-center">
          Total Votes: {initialPoll.totalVotes.toLocaleString()}
        </p>
      </CardFooter>
    </Card>
  );
}
