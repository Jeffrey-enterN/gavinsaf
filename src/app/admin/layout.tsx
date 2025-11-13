'use client';
import { usePathname } from 'next/navigation';
import { AdminAuthProvider } from '@/context/AdminAuthContext';
import AdminAuthGuard from '@/components/app/AdminAuthGuard';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAuthPage = pathname === '/admin/auth';

  return (
    <AdminAuthProvider>
      {isAuthPage ? children : <AdminAuthGuard>{children}</AdminAuthGuard>}
    </AdminAuthProvider>
  );
}
