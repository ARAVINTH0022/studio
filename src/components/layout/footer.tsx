import { Logo } from '@/components/logo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <Logo className="text-base" />
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} Ashan Tech Labs. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
