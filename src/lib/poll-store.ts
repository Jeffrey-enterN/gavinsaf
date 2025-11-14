
// This file IS the source of truth for the poll data.
import type { Poll } from './types';

let currentPoll: Poll = {
  id: 'local-1',
  question: "Should Gavin be kicked out so Chewie can have his room?",
  sponsor: {
    name: 'BarkBox',
    url: 'https://www.barkbox.com',
  },
  options: [
    { text: 'Yes', votes: 0, label: 'Kick Out Gavin!' },
    { text: 'No', votes: 0, label: 'Kick Out the Dog!' },
  ],
  totalVotes: 0,
};

export function getPoll(): Poll {
  // Return a copy to prevent direct mutation of the store from outside
  return JSON.parse(JSON.stringify(currentPoll));
}

export function updatePoll(newPoll: Poll): void {
  // Update the entire poll object
  currentPoll = JSON.parse(JSON.stringify(newPoll));
}
