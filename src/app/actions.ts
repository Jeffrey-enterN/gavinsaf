
'use server';

import { revalidatePath } from 'next/cache';
import type { Poll, DailyQuestion } from '@/lib/types';
import { getFirestore, doc, collection, addDoc, getDocs, query, where, serverTimestamp, updateDoc, limit, Timestamp } from 'firebase/firestore';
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
    
    // In a real app, you would have more robust security rules to prevent multiple votes.
    // For this prototype, we'll check on the server-side.
    // The security rules should be the primary enforcement of this.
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
  
    // Fetch the most recent daily question
    const q = query(collection(firestore, 'daily_questions'), where('endDate', '>=', new Date()), limit(1));
    const snapshot = await getDocs(q);

    let docToUpdate;
    if (!snapshot.empty) {
        docToUpdate = snapshot.docs[0];
    }

    let sponsorId = docToUpdate?.data().sponsorId;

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
    
    // If no active poll, create one.
    if (!docToUpdate) {
        const newPollData: Omit<DailyQuestion, 'id'> = {
            questionText: question || "Should Gavin be kicked out so Chewie can have his room?",
            option1: option1 || "Kick Out Gavin!",
            option2: option2 || "Kick Out the Dog!",
            startDate: Timestamp.now(),
            endDate: Timestamp.fromDate(new Date(Date.now() + 24 * 60 * 60 * 1000)), // 24 hours from now
            sponsorId: sponsorId || null,
        };
        const newDocRef = await addDoc(collection(firestore, 'daily_questions'), newPollData);
        await updateDoc(newDocRef, { id: newDocRef.id });
        revalidatePath('/');
        revalidatePath('/admin');
        return;
    }

    const docRef = doc(firestore, 'daily_questions', docToUpdate.id);
    
    const updateData: any = {};
    if (question) updateData.questionText = question;
    if (option1) updateData.option1 = option1;
    if (option2) updateData.option2 = option2;
    if (sponsorId !== undefined) updateData.sponsorId = sponsorId;

    if (Object.keys(updateData).length > 0) {
        await updateDoc(docRef, updateData);
    }
  
    revalidatePath('/');
    revalidatePath('/admin');
}
