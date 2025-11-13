'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { suggestDailyQuestion, SuggestDailyQuestionOutput } from '@/ai/flows/suggest-daily-question';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Wand2, Copy } from 'lucide-react';
import { Separator } from '../ui/separator';

const FormSchema = z.object({
  currentTrends: z.string().min(1, 'Please provide current trends.'),
  historicalPollData: z.string().min(1, 'Please provide historical data.'),
  sponsorInformation: z.string().min(1, 'Please provide sponsor info.'),
});

const dayOfWeek = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());

interface QuestionSuggesterProps {
  onSuggestion: (question: string) => void;
}

export default function QuestionSuggester({ onSuggestion }: QuestionSuggesterProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SuggestDailyQuestionOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      currentTrends: 'AI in art, sustainable fashion, remote work productivity hacks',
      historicalPollData: 'Previous polls about technology get high engagement. Food-related polls do well on Fridays.',
      sponsorInformation: 'Innovate Inc. (AI software), Quantum Solutions (data services)',
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const suggestion = await suggestDailyQuestion({ ...data, dayOfWeek });
      setResult(suggestion);
    } catch (error) {
      console.error('Error generating suggestion:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate a suggestion. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleCopyToForm = () => {
    if (result) {
      onSuggestion(result.suggestedQuestion);
      toast({
        title: 'Copied!',
        description: 'Question has been copied to the form.',
      });
    }
  };

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>AI Question Suggester</CardTitle>
        <CardDescription>
          Generate engaging poll questions based on trends, history, and sponsors.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="currentTrends"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Trends</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., AI in art, sustainable fashion" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="historicalPollData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Historical Poll Data</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Tech polls are popular, food polls do well on Fridays." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sponsorInformation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sponsor Information</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Innovate Inc. (AI), Quantum Solutions (data)" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              <Wand2 className="mr-2 h-4 w-4" />
              {isLoading ? 'Generating...' : 'Generate Suggestion'}
            </Button>
          </form>
        </Form>
        {result && (
          <div className="mt-6 space-y-4 rounded-lg border bg-muted/50 p-4">
            <Separator />
            <div>
              <h4 className="font-semibold">Suggested Question:</h4>
              <p className="text-primary font-medium">{result.suggestedQuestion}</p>
            </div>
            <div>
              <h4 className="font-semibold">Reasoning:</h4>
              <p className="text-sm text-muted-foreground">{result.reasoning}</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleCopyToForm}>
              <Copy className="mr-2 h-4 w-4" />
              Use This Question
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
