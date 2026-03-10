'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const publicLinks = [
  { href: '/', label: 'Home' },
  { href: '/programs', label: 'Programs' },
  { href: '/trainers', label: 'Trainers' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, logout, isLoading } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const getDashboardLink = () => {
    if (!user) return null;
    if (user.role === 'admin') return '/dashboard';
    if (user.role === 'trainer') return '/trainer';
    return '/member';
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/90 shadow-md">
      <Container>
        <nav className="flex h-16 sm:h-[4.25rem] items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-xl tracking-tight shrink-0 transition-all duration-200 hover:opacity-90"
          >
            <span className="text-primary">EliteFit</span>
            <span className="text-foreground">Gym</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {publicLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 hover:text-primary hover:bg-primary/10',
                  pathname === link.href
                    ? 'text-primary bg-primary/10'
                    : 'text-muted-foreground'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop auth */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {!isLoading && (
              <>
                {user ? (
                  <div className="flex items-center gap-2">
                    {getDashboardLink() && (
                      <Button asChild variant="secondary" size="sm" className="rounded-xl">
                        <Link href={getDashboardLink()!}>Dashboard</Link>
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={logout}
                      className="rounded-xl text-muted-foreground hover:text-foreground"
                    >
                      Logout
                    </Button>
                  </div>
                ) : (
                  <>
                    <Button asChild variant="ghost" size="sm" className="rounded-xl">
                      <Link href="/login">Login</Link>
                    </Button>
                    <Button asChild size="sm" className="rounded-xl">
                      <Link href="/register">Join Now</Link>
                    </Button>
                  </>
                )}
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            {!isLoading && user && getDashboardLink() && (
              <Button asChild variant="secondary" size="sm" className="rounded-xl">
                <Link href={getDashboardLink()!}>Dashboard</Link>
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="rounded-xl lg:hidden"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </nav>
      </Container>

      {/* Mobile menu overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-background/98 backdrop-blur-lg lg:hidden transition-opacity duration-200',
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        aria-hidden={!mobileOpen}
      >
        <div className="flex flex-col min-h-full pt-20 pb-8 px-6">
          <nav className="flex flex-col gap-1">
            {publicLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'px-4 py-3 rounded-xl text-base font-semibold transition-all duration-200',
                  pathname === link.href
                    ? 'text-primary bg-primary/10'
                    : 'text-foreground hover:bg-primary/10'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 pt-8 border-t border-border flex flex-col gap-2">
            {!isLoading && (
              <>
                {user ? (
                  <Button
                    variant="ghost"
                    className="justify-center rounded-xl"
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                  >
                    Logout
                  </Button>
                ) : (
                  <>
                    <Button asChild variant="outline" size="lg" className="rounded-xl">
                      <Link href="/login" onClick={() => setMobileOpen(false)}>
                        Login
                      </Link>
                    </Button>
                    <Button asChild size="lg" className="rounded-xl font-semibold">
                      <Link href="/register" onClick={() => setMobileOpen(false)}>
                        Join Now
                      </Link>
                    </Button>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
