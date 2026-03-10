import Link from 'next/link';
import { Container } from '@/components/ui/Container';

const mainLinks = [
  { href: '/programs', label: 'Programs' },
  { href: '/trainers', label: 'Trainers' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-card/70 py-14 sm:py-16 lg:py-20">
      <Container>
        <div className="flex flex-col gap-10 sm:gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-bold text-lg tracking-tight text-foreground hover:opacity-90 transition-opacity"
            >
              <span className="text-primary">EliteFit</span>
              <span>Gym</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Premium fitness training and community. Transform your body, elevate your life.
            </p>
          </div>
          <nav className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-8 gap-y-4 sm:gap-6">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary font-medium transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-10 pt-8 border-t border-border text-center sm:text-left">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} EliteFit Gym. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
