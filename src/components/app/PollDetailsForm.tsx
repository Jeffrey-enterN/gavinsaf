'use client';

import { useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { updatePollDetails } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import type { Poll } from '@/lib/types';

const FormSchema = z.object({
  question: z.string().min(10, { message: 'Question must be at least 10 characters.' }),
  positiveLabel: z.string().min(1, { message: 'Positive button label is required.' }),
  negativeLabel: z.string().min(1, { message: 'Negative button label is required.' }),
  sponsorName: z.string().optional(),
  sponsorUrl: z.string().url({ message: 'Please enter a valid URL for the sponsor.' }).optional().or(z.literal('')),
});

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Updating...' : 'Update Poll Details'}
    </Button>
  );
}

interface PollDetailsFormProps {
  poll: Poll;
}

export default function PollDetailsForm({ poll }: PollDetailsFormProps) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      question: poll.question,
      positiveLabel: poll.options.find(o => o.text === 'Yes')?.label || '',
      negativeLabel: poll.options.find(o => o.text === 'No')?.label || '',
      sponsorName: poll.sponsor?.name || '',
      sponsorUrl: poll.sponsor?.url || '',
    },
  });

  return (
    <Card>
      <Form {...form}>
        <form action={updatePollDetails}>
          <CardHeader>
            <CardTitle>Update Poll Details</CardTitle>
            <CardDescription>
              Edit the main poll question, button labels, and sponsor information.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="question"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Poll Question</FormLabel>
                  <FormControl>
                    <Textarea placeholder="What should be the daily question?" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="positiveLabel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Positive Button Label</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Yes, do it!" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="negativeLabel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Negative Button Label</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., No, never!" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sponsorName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sponsor Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., BarkBox" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sponsorUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sponsor Website URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://www.barkbox.com" {...field} />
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
