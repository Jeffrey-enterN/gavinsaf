import type { Timestamp } from 'firebase/firestore';

export type PollOption = {
  text: string;
  votes: number;
};

export type Poll = {
  question: string;
  options: PollOption[];
  totalVotes: number;
};

export type Message = {
    id: string;
    messageText: string;
    submittedDateTime: Timestamp;
    isApproved: boolean;
    userId: string;
};
