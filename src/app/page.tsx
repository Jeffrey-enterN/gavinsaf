import { Header } from '@/components/app/Header';
import { PhotoCarousel } from '@/components/app/PhotoCarousel';
import PollDisplay from '@/components/app/PollDisplay';
import { getPoll } from '@/app/actions';

export default async function Home() {
  const poll = await getPoll();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col items-center gap-8 p-4 md:p-8">
        <div className="w-full max-w-4xl">
          <PollDisplay initialPoll={poll} />
        </div>
        <div className="w-full max-w-6xl">
          <PhotoCarousel />
        </div>
      </main>
    </div>
  );
}
