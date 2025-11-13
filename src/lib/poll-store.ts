// Simple in-memory store for the prototype. This will reset on server restarts.
import type { Poll } from './types';

let currentPoll: Poll = {
  question: 'Should Gavin follow Mike and wipe for him from now on?',
  options: [
    { text: 'Yes', votes: 200 },
    { text: 'No', votes: 800 },
  ],
  totalVotes: 1000,
};

export function getPoll(): Poll {
  return JSON.parse(JSON.stringify(currentPoll));
}

export function updatePoll(newPoll: Poll): void {
  currentPoll = JSON.parse(JSON.stringify(newPoll));
}
