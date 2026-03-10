'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Navbar } from '@/components/layout/Navbar';

export default function TrainerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.replace('/login');
      return;
    }
    if (user.role === 'admin') {
      router.replace('/dashboard');
      return;
    }
    if (user.role === 'member') {
      router.replace('/member');
      return;
    }
  }, [user, isLoading, router]);

  if (isLoading || !user || user.role !== 'trainer') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="container py-8">
        <nav className="mb-8 flex gap-4 border-b border-border pb-4">
          <Link href="/trainer" className="text-sm font-medium text-primary">Dashboard</Link>
          <Link href="/trainer/bookings" className="text-sm font-medium text-muted-foreground hover:text-foreground">My bookings</Link>
          <Link href="/trainer/availability" className="text-sm font-medium text-muted-foreground hover:text-foreground">Availability</Link>
          <Link href="/trainer/profile" className="text-sm font-medium text-muted-foreground hover:text-foreground">Profile</Link>
        </nav>
        {children}
      </div>
    </div>
  );
}
