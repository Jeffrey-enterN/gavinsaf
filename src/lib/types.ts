import type { Timestamp } from 'firebase/firestore';

export type PollOption = {
  text: string;
  votes: number;
  label: string;
};

export type Poll = {
  question: string;
  sponsor: {
    name: string;
    url: string;
  };
  options: PollOption[];
  totalVotes: number;
};
