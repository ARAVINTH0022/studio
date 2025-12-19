import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'flex flex-col items-center font-headline text-foreground/90 transition-colors hover:text-foreground',
        className
      )}
    >
      <svg
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="size-10 shrink-0"
      >
        <path 
          d="M12 2C11.4477 2 11 2.44772 11 3V6.58579L8.70711 4.29289C8.31658 3.90237 7.68342 3.90237 7.29289 4.29289C6.90237 4.68342 6.90237 5.31658 7.29289 5.70711L10.5858 9H7C6.44772 9 6 9.44772 6 10C6 10.5523 6.44772 11 7 11H17C17.5523 11 18 10.5523 18 10C18 9.44772 17.5523 9 17 9H13.4142L16.7071 5.70711C17.0976 5.31658 17.0976 4.68342 16.7071 4.29289C16.3166 3.90237 15.6834 3.90237 15.2929 4.29289L13 6.58579V3C13 2.44772 12.5523 2 12 2Z" 
          fill="hsl(var(--primary))" 
        />
        <path 
          d="M6 13C4.34315 13 3 14.3431 3 16V19C3 20.6569 4.34315 22 6 22H9V19C9 17.3431 7.65685 16 6 16H5V13H6Z" 
          fill="hsl(var(--primary))" 
        />
        <path 
          d="M18 13C19.6569 13 21 14.3431 21 16V19C21 20.6569 19.6569 22 18 22H15V19C15 17.3431 16.3431 16 18 16H19V13H18Z" 
          fill="hsl(var(--primary))" 
        />
      </svg>
      <span className="mt-1 text-sm font-semibold">Ashan Tech Labs</span>
    </Link>
  );
}
