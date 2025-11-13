'use client';

import { useEffect, useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useFirebase, useMemoFirebase } from '@/firebase';
import { collection, addDoc, serverTimestamp, query, where, orderBy } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { Message } from '@/lib/types';

const MessageSchema = z.object({
  messageText: z.string().min(5, 'Message must be at least 5 characters.').max(280, 'Message must be 280 characters or less.'),
});

type MessageFormData = z.infer<typeof MessageSchema>;

const ApprovedMessages = () => {
    const { firestore } = useFirebase();
    
    const messagesQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(
            collection(firestore, 'messages'),
            where('isApproved', '==', true),
            orderBy('submittedDateTime', 'desc')
        );
    }, [firestore]);

    const { data: messages, isLoading } = useCollection<Message>(messagesQuery);
    
    if (isLoading) return <p className="text-center text-muted-foreground">Loading messages...</p>;

    return (
        <div className="space-y-4">
            {messages && messages.length > 0 ? (
                messages.map((message) => (
                    <Card key={message.id} className="bg-card/50">
                        <CardContent className="p-4">
                            <p className="text-foreground">{message.messageText}</p>
                            <p className="text-xs text-muted-foreground mt-2">
                                {new Date(message.submittedDateTime.seconds * 1000).toLocaleString()}
                            </p>
                        </CardContent>
                    </Card>
                ))
            ) : (
                <p className="text-center text-muted-foreground">No messages yet. Be the first to leave one!</p>
            )}
        </div>
    );
};


export default function MessageWall() {
  const { auth, firestore, user, isUserLoading } = useFirebase();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isUserLoading && !user && auth) {
      initiateAnonymousSignIn(auth);
    }
  }, [user, isUserLoading, auth]);

  const form = useForm<MessageFormData>({
    resolver: zodResolver(MessageSchema),
    defaultValues: {
      messageText: '',
    },
  });

  const onSubmit: SubmitHandler<MessageFormData> = async (data) => {
    if (!user || !firestore) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'You must be signed in to post a message.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await addDoc(collection(firestore, 'messages'), {
        messageText: data.messageText,
        submittedDateTime: serverTimestamp(),
        isApproved: false,
        userId: user.uid,
      });

      toast({
        title: 'Message Submitted!',
        description: 'Your message has been sent for approval.',
      });
      form.reset();
    } catch (error) {
      console.error('Error submitting message:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh!',
        description: 'Could not submit your message. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full border-2 bg-card/80">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary uppercase">Message Wall</CardTitle>
        <CardDescription>Leave a message for Gavin. Approved messages will be displayed publicly.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="messageText"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Your Message</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={isUserLoading ? "Authenticating..." : (user ? "Type your message for Gavin..." : "Please wait...")}
                      {...field}
                      disabled={!user || isSubmitting || isUserLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={!user || isSubmitting || isSubmitting} className="w-full font-bold uppercase">
              {isSubmitting ? 'Submitting...' : 'Submit Message'}
            </Button>
          </form>
        </Form>
        <div className="mt-8">
            <ApprovedMessages />
        </div>
      </CardContent>
    </Card>
  );
}
