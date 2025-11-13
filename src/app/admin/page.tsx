import { Header } from '@/components/app/Header';
import AdminPage from '@/components/app/AdminPage';
import { getPoll } from '@/app/actions';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default async function AdminDashboardPage() {
  const poll = await getPoll();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 p-4 md:p-8">
        <div className="mx-auto grid max-w-6xl gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-bold">Admin Dashboard</CardTitle>
              <CardDescription>Manage your daily polls and get AI-powered suggestions.</CardDescription>
            </CardHeader>
          </Card>
          <AdminPage currentQuestion={poll.question} />
        </div>
      </main>
    </div>
  );
}
