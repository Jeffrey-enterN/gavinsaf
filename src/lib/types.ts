import type { Timestamp } from 'firebase/firestore';

export type PollOption = {
  text: string;
  votes: number;
  label: string;
};

export type Poll = {
  id: string;
  question: string;
  sponsor: {
    name: string;
    url: string;
  };
  options: PollOption[];
  totalVotes: number;
};

export interface DailyQuestion {
    id: string;
    questionText: string;
    option1: string;
    option2: string;
    startDate: Timestamp;
    endDate: Timestamp;
    sponsorId?: string;
}

export interface Vote {
    id: string;
    dailyQuestionId: string;
    userId: string;
    voteOption: 1 | 2;
    voteDateTime: Timestamp;
}

export interface Sponsor {
    id: string;
    name: string;
    logoUrl: string;
    websiteUrl: string;
}
