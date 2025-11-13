'use client';

import { useState } from 'react';
import QuestionSuggester from './QuestionSuggester';
import SetQuestionForm from './SetQuestionForm';

interface AdminPageProps {
  currentQuestion: string;
}

export default function AdminPage({ currentQuestion }: AdminPageProps) {
  const [suggestedQuestion, setSuggestedQuestion] = useState('');

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <QuestionSuggester onSuggestion={setSuggestedQuestion} />
      <SetQuestionForm
        currentQuestion={currentQuestion}
        suggestedQuestion={suggestedQuestion}
      />
    </div>
  );
}
