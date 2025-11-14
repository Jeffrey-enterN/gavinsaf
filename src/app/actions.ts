'use server';

import { revalidatePath } from 'next/cache';
import type { Poll, PollOption } from '@/lib/types';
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
      ...getCurrentPoll(),
      question: question.trim(),
    };
    updatePoll(newPoll);
  }
  revalidatePath('/');
  revalidatePath('/admin');
}

export async function updatePollDetails(formData: FormData) {
    const currentPoll = getCurrentPoll();

    const question = formData.get('question') as string;
    const positiveLabel = formData.get('positiveLabel') as string;
    const negativeLabel = formData.get('negativeLabel') as string;
    const sponsorName = formData.get('sponsorName') as string;
    const sponsorUrl = formData.get('sponsorUrl') as string;
  
    if (question && positiveLabel && negativeLabel && sponsorName && sponsorUrl) {
      
      const positiveOption = currentPoll.options.find(o => o.text === 'Yes') || { text: 'Yes', votes: 0, label: ''};
      const negativeOption = currentPoll.options.find(o => o.text === 'No') || { text: 'No', votes: 0, label: ''};

      const updatedPoll: Poll = {
        ...currentPoll,
        question,
        sponsor: {
            name: sponsorName,
            url: sponsorUrl,
        },
        options: [
          { ...positiveOption, label: positiveLabel },
          { ...negativeOption, label: negativeLabel },
        ],
      };
      updatePoll(updatedPoll);
    }
  
    revalidatePath('/');
    revalidatePath('/admin');
  }