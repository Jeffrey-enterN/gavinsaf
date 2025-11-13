'use server';

import { revalidatePath } from 'next/cache';
import type { Poll } from '@/lib/types';
import { getPoll as getCurrentPoll, updatePoll } from '@/lib/poll-store';

export async function getPoll(): Promise<Poll> {
  // Add a small delay to simulate network latency
  await new Promise(resolve => setTimeout(resolve, 200));
  return getCurrentPoll();
}

export async function registerVote(previousState: Poll, formData: FormData): Promise<Poll> {
  const currentPoll = getCurrentPoll();
  const optionText = formData.get('option') as string;

  if (optionText) {
    const option = currentPoll.options.find(o => o.text === optionText);
    if (option) {
      option.votes += 1;
      currentPoll.totalVotes += 1;
      updatePoll(currentPoll);
    }
  }
  revalidatePath('/');
  return getCurrentPoll();
}

export async function setNewQuestion(formData: FormData) {
  const question = formData.get('question') as string;

  if (question && question.trim().length > 0) {
    const newPoll = {
      question: question.trim(),
      options: [
        { text: 'Yes', votes: 0 },
        { text: 'No', votes: 0 },
      ],
      totalVotes: 0,
    };
    updatePoll(newPoll);
  }
  revalidatePath('/');
  revalidatePath('/admin');
}
