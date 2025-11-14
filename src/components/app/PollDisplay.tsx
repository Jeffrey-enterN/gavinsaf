'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import type { Poll } from '@/lib/types';
import { registerVote } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useUser } from '@/firebase';
import { useToast } from '@/hooks/use-toast';

interface PollDisplayProps {
  initialPoll: Poll & { id: string };
}

function VoteButton({ option, children, variant }: { option: 1 | 2; children: React.ReactNode, variant: 'primary' | 'secondary' }) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      name="option"
      value={option}
      className="w-full text-lg py-6 transition-all duration-300 transform active:scale-95 font-bold uppercase"
      variant={variant === 'primary' ? 'default' : 'destructive'}
      disabled={pending}
    >
      {pending ? 'Voting...' : children}
    </Button>
  );
}


export default function PollDisplay({ initialPoll }: PollDisplayProps) {
    const { user } = useUser();
    const { toast } = useToast();

    // The component now relies on the `initialPoll` prop which is dynamically fetched.
    const poll = initialPoll;

    const handleVote = async (formData: FormData) => {
        if (!user) {
            toast({ variant: 'destructive', title: 'Error', description: 'You must be signed in to vote.' });
            return;
        }
        if (!poll.id) {
             toast({ variant: 'destructive', title: 'Error', description: 'Poll ID is missing.' });
            return;
        }

        const option = parseInt(formData.get('option') as string, 10);
        if (option !== 1 && option !== 2) {
             toast({ variant: 'destructive', title: 'Error', description: 'Invalid vote option.' });
            return;
        }

        const result = await registerVote(poll.id, option, user.uid);

        if (result?.error) {
            toast({ variant: 'destructive', title: 'Vote failed', description: result.error });
        } else {
            toast({ title: 'Success', description: 'Your vote has been cast!' });
        }
    };


    const option1 = poll.options[0] || { text: 'Yes', votes: 0, label: 'Yes' };
    const option2 = poll.options[1] || { text: 'No', votes: 0, label: 'No' };
    const totalVotes = poll.totalVotes;
    const option1Percentage = totalVotes > 0 ? (option1.votes / totalVotes) * 100 : 0;
    const option2Percentage = totalVotes > 0 ? (option2.votes / totalVotes) * 100 : 0;


  return (
    <div className="space-y-4">
      <Card className="w-full border-2 bg-card/80">
        <CardHeader>
          <CardTitle className="text-2xl md:text-3xl font-bold text-center font-headline uppercase text-primary">
            {poll.question}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form action={handleVote} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <VoteButton option={1} variant="primary">
              {option1.label}
            </VoteButton>
            <VoteButton option={2} variant="secondary">
              {option2.label}
            </VoteButton>
          </form>
        </CardContent>
      </Card>
      
      <Card className="w-full border-2 bg-card/80">
        <CardHeader>
            <CardTitle className="font-headline text-2xl text-primary uppercase text-center">Vote Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4 items-center">
                <div className="text-left">
                    <p className="font-bold text-4xl text-primary">{option1.votes}</p>
                    <p className="text-sm uppercase text-muted-foreground">{option1.label}</p>
                </div>
                <div className="text-right">
                    <p className="font-bold text-4xl text-destructive">{option2.votes}</p>
                    <p className="text-sm uppercase text-muted-foreground">{option2.label}</p>
                </div>
            </div>

            <div className="space-y-2">
                <div className="w-full">
                     <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>{option1.label}</span>
                        <span>{option1Percentage.toFixed(1)}%</span>
                    </div>
                    <Progress value={option1Percentage} className="h-6 [&>div]:bg-primary" />
                </div>
                <div className="w-full">
                     <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>{option2.label}</span>
                        <span>{option2Percentage.toFixed(1)}%</span>
                    </div>
                    <Progress value={option2Percentage} className="h-6 [&>div]:bg-destructive" />
                </div>
            </div>
             <div className="text-center text-sm uppercase text-muted-foreground pt-4">
                Total Votes: {totalVotes}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
