'use client';

import { useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { setNewQuestion } from '@/app/actions';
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

const FormSchema = z.object({
  question: z.string().min(10, { message: 'Question must be at least 10 characters.' }),
});

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Updating...' : 'Set New Daily Question Only'}
    </Button>
  );
}

interface SetQuestionFormProps {
  currentQuestion: string;
  suggestedQuestion: string;
}

export default function SetQuestionForm({ currentQuestion, suggestedQuestion }: SetQuestionFormProps) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      question: '',
    },
  });

  useEffect(() => {
    if (suggestedQuestion) {
      form.setValue('question', suggestedQuestion);
    }
  }, [suggestedQuestion, form]);

  return (
    <Card>
      <Form {...form}>
        <form action={setNewQuestion}>
          <CardHeader>
            <CardTitle>Set Daily Question Only</CardTitle>
            <CardDescription>
              Quickly update just the poll question. The sponsor and button labels will remain unchanged.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              <strong>Current Question:</strong> {currentQuestion}
            </p>
            <FormField
              control={form.control}
              name="question"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Question</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Is pineapple a valid pizza topping?"
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
