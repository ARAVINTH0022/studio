import Link from 'next/link';
import { Bot } from 'lucide-react';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 text-xl font-bold font-headline ${className}`}>
      <Bot className="size-8 text-primary" />
      <span>Ashan Tech Labs</span>
    </Link>
  );
}
