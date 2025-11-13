'use server';

import { revalidatePath } from 'next/cache';
import type { Poll } from '@/lib/types';

// Simple in-memory store for the prototype. This will reset on server restarts.
let currentPoll: Poll = {
  question: 'Is having a daily poll a good way to drive engagement?',
  options: [
    { text: 'Yes, absolutely!', votes: 138 },
    { text: 'No, not really.', votes: 42 },
  ],
  totalVotes: 180,
};

export async function getPoll(): Promise<Poll> {
  // Add a small delay to simulate network latency
  await new Promise(resolve => setTimeout(resolve, 500));
  return JSON.parse(JSON.stringify(currentPoll));
}

export async function registerVote(formData: FormData) {
  const optionText = formData.get('option') as string;

  if (optionText) {
    const option = currentPoll.options.find(o => o.text === optionText);
    if (option) {
      option.votes += 1;
      currentPoll.totalVotes += 1;
    }
  }
  revalidatePath('/');
}

export async function setNewQuestion(formData: FormData) {
  const question = formData.get('question') as string;

  if (question && question.trim().length > 0) {
    currentPoll = {
      question: question.trim(),
      options: [
        { text: 'Yes', votes: 0 },
        { text: 'No', votes: 0 },
      ],
      totalVotes: 0,
    };
  }
  revalidatePath('/');
  revalidatePath('/admin');
}
