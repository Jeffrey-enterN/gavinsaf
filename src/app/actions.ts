'use server';

import { revalidatePath } from 'next/cache';
import type { Poll, DailyQuestion } from '@/lib/types';
import { getPoll as getCurrentPoll, updatePoll } from '@/lib/poll-store';
import { getFirestore, doc, collection, addDoc, getDocs, query, where, serverTimestamp } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';

export async function getPoll(): Promise<Poll | null> {
  // This function will now fetch from firestore on the client-side component
  // so we can return null here or the old in-memory poll as a fallback.
  return null;
}

export async function registerVote(pollId: string, option: 1 | 2, userId: string) {
    const { firestore } = initializeFirebase();
    const dailyQuestionRef = doc(firestore, 'daily_questions', pollId);
    const votesRef = collection(dailyQuestionRef, 'votes');
    
    // Check if the user has already voted
    const voteQuery = query(votesRef, where('userId', '==', userId));
    const voteSnapshot = await getDocs(voteQuery);

    if (!voteSnapshot.empty) {
        console.log("User has already voted.");
        return { error: 'You have already voted.' };
    }

    // Add the new vote
    await addDoc(votesRef, {
        dailyQuestionId: pollId,
        voteOption: option,
        voteDateTime: serverTimestamp(),
        userId: userId,
    });
    
    revalidatePath('/');
    return { success: true };
}


export async function setNewQuestion(formData: FormData) {
  const question = formData.get('question') as string;

  if (question && question.trim().length > 0) {
    const { firestore } = initializeFirebase();
    // This is a simplified version. In a real app, you would fetch the current daily question
    // and update it, or create a new one.
    // For now, we'll assume there is one to update.
    const q = query(collection(firestore, 'daily_questions'));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
        const docToUpdate = snapshot.docs[0];
        const docRef = doc(firestore, 'daily_questions', docToUpdate.id);
        const { updateDoc } = await import('firebase/firestore');
        await updateDoc(docRef, {
            questionText: question.trim()
        });
    }
  }
  revalidatePath('/');
  revalidatePath('/admin');
}

export async function updatePollDetails(formData: FormData) {
    const { firestore } = initializeFirebase();

    const question = formData.get('question') as string;
    const option1 = formData.get('positiveLabel') as string;
    const option2 = formData.get('negativeLabel') as string;
    const sponsorName = formData.get('sponsorName') as string;
    const sponsorUrl = formData.get('sponsorUrl') as string;
  
    if (question && option1 && option2) {
      // In a real app, you'd likely want to fetch a specific poll to update.
      // For this prototype, we'll just grab the first daily question.
      const q = query(collection(firestore, 'daily_questions'));
      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        const docToUpdate = snapshot.docs[0];
        const docRef = doc(firestore, 'daily_questions', docToUpdate.id);
        const { updateDoc } = await import('firebase/firestore');

        let sponsorId = docToUpdate.data().sponsorId;

        // If sponsor info is provided, find or create the sponsor
        if(sponsorName && sponsorUrl) {
            const sponsorQuery = query(collection(firestore, 'sponsors'), where('name', '==', sponsorName), limit(1));
            const sponsorSnapshot = await getDocs(sponsorQuery);
            if (sponsorSnapshot.empty) {
                // Create new sponsor
                const sponsorColRef = collection(firestore, 'sponsors');
                const newSponsorRef = await addDoc(sponsorColRef, { name: sponsorName, websiteUrl: sponsorUrl, logoUrl: '' });
                sponsorId = newSponsorRef.id;
                // Also update the id field
                await updateDoc(newSponsorRef, { id: sponsorId });

            } else {
                sponsorId = sponsorSnapshot.docs[0].id;
            }
        } else {
            sponsorId = null;
        }

        await updateDoc(docRef, {
            questionText: question,
            option1: option1,
            option2: option2,
            sponsorId: sponsorId,
        });
      }
    }
  
    revalidatePath('/');
    revalidatePath('/admin');
}
