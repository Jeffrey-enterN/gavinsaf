// This file is no longer the primary source of truth.
// Poll data is now managed in Firestore.
// This is kept for potential fallback or reference, but is not actively used by the main poll display.
import type { Poll } from './types';

let currentPoll: Poll = {
  id: 'local',
  question: "Should Gavin's dad make Gavin keep Chewie in his room forever?",
  sponsor: {
    name: 'BarkBox',
    url: 'https://www.barkbox.com',
  },
  options: [
    { text: 'Yes', votes: 0, label: 'Chewie Deserves Gavin\'s Room' },
    { text: 'No', votes: 0, label: 'Abandon the Dog' },
  ],
  totalVotes: 0,
};

export function getPoll(): Poll {
  return JSON.parse(JSON.stringify(currentPoll));
}

export function updatePoll(newPoll: Poll): void {
  currentPoll = JSON.parse(JSON.stringify(newPoll));
}
