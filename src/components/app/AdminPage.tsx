'use client';

import { useState } from 'react';
import QuestionSuggester from './QuestionSuggester';
import SetQuestionForm from './SetQuestionForm';
import { Poll } from '@/lib/types';
import PollDetailsForm from './PollDetailsForm';

interface AdminPageProps {
  poll: Poll;
}

export default function AdminPage({ poll }: AdminPageProps) {
  const [suggestedQuestion, setSuggestedQuestion] = useState('');

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <PollDetailsForm poll={poll} />
      <div className="space-y-8">
        <QuestionSuggester onSuggestion={setSuggestedQuestion} />
        <SetQuestionForm
          currentQuestion={poll.question}
          suggestedQuestion={suggestedQuestion}
        />
      </div>
    </div>
  );
}
