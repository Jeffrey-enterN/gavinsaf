'use client';

import { useMemoFirebase } from '@/firebase/provider';
import { useFirebase } from '@/firebase';
import { collection, query, where, orderBy, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Message } from '@/lib/types';
import { Check, Trash2 } from 'lucide-react';

export default function MessageApproval() {
  const { firestore } = useFirebase();
  const { toast } = useToast();

  const pendingMessagesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'messages'),
      where('isApproved', '==', false),
      orderBy('submittedDateTime', 'asc')
    );
  }, [firestore]);

  const { data: messages, isLoading } = useCollection<Message>(pendingMessagesQuery);

  const handleApprove = async (id: string) => {
    if (!firestore) return;
    const messageRef = doc(firestore, 'messages', id);
    try {
      await updateDoc(messageRef, { isApproved: true });
      toast({ title: 'Success', description: 'Message approved.' });
    } catch (error) {
      console.error("Error approving message: ", error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not approve message.' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!firestore) return;
    const messageRef = doc(firestore, 'messages', id);
    try {
      await deleteDoc(messageRef);
      toast({ title: 'Success', description: 'Message deleted.' });
    } catch (error) {
        console.error("Error deleting message: ", error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not delete message.' });
    }
  };

  return (
    <Card className="border-2">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary uppercase">Approve Messages</CardTitle>
        <CardDescription>Review and approve or delete messages from the wall.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && <p>Loading pending messages...</p>}
        {!isLoading && (!messages || messages.length === 0) && (
          <p className="text-muted-foreground">No pending messages to approve.</p>
        )}
        <div className="space-y-4">
          {messages && messages.map((message) => (
            <Card key={message.id} className="bg-card/50">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-foreground">{message.messageText}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(message.submittedDateTime.seconds * 1000).toLocaleString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button size="icon" variant="outline" onClick={() => handleApprove(message.id)} aria-label="Approve">
                    <Check className="h-4 w-4 text-green-500" />
                  </Button>
                  <Button size="icon" variant="outline" onClick={() => handleDelete(message.id)} aria-label="Delete">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
