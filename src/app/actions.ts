
'use server';

import { revalidatePath } from 'next/cache';
import type { Poll, DailyQuestion } from '@/lib/types';
import { getPoll as getPollFromStore, updatePoll } from '@/lib/poll-store';


export async function getPoll(): Promise<Poll | null> {
  return getPollFromStore();
}

export async function registerVote(pollId: string, option: 1 | 2) {
    const poll = getPollFromStore();
    if (poll.id !== pollId) {
        return { error: 'Poll not found' };
    }

    if (option === 1) {
        poll.options[0].votes += 1;
    } else {
        poll.options[1].votes += 1;
    }
    poll.totalVotes += 1;
    
    updatePoll(poll);
    revalidatePath('/');
    return { success: true };
}


export async function setNewQuestion(formData: FormData) {
  const question = formData.get('question') as string;

  if (question && question.trim().length > 0) {
    const poll = getPollFromStore();
    poll.question = question.trim();
    updatePoll(poll);
  }
  revalidatePath('/');
  revalidatePath('/admin');
}

export async function updatePollDetails(formData: FormData) {
    const poll = getPollFromStore();

    const question = formData.get('question') as string;
    const option1 = formData.get('positiveLabel') as string;
    const option2 = formData.get('negativeLabel') as string;
    const sponsorName = formData.get('sponsorName') as string;
    const sponsorUrl = formData.get('sponsorUrl') as string;

    if (question) poll.question = question;
    if (option1) poll.options[0].label = option1;
    if (option2) poll.options[1].label = option2;
    if (sponsorName) poll.sponsor.name = sponsorName;
    if (sponsorUrl) poll.sponsor.url = sponsorUrl;
    
    updatePoll(poll);
  
    revalidatePath('/');
    revalidatePath('/admin');
}
