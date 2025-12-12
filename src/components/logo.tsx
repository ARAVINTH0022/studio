import Link from 'next/link';

function LogoIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M50 0L100 28.87V86.6L50 115.47L0 86.6V28.87L50 0Z" fill="currentColor"/>
      <path d="M50 8.66L91.34 33.6V81.87L50 106.81L8.66 81.87V33.6L50 8.66Z" fill="white"/>
      <path d="M50 11.55L88.45 35.05V80.42L50 103.92L11.55 80.42V35.05L50 11.55Z" fill="currentColor"/>
      <path d="M50 101.03L14.43 80.42V35.05L50 14.43L85.57 35.05V80.42L50 101.03ZM17.32 78.98L50 98.15L82.68 78.98V36.49L50 17.32L17.32 36.49V78.98Z" fill="white"/>
      <path d="M65.49 43.12L50 25.85L34.51 43.12V77.66L50 94.93L65.49 77.66V43.12ZM62.6 76.22L50 89.2L37.4 76.22V44.56L50 31.58L62.6 44.56V76.22Z" fill="white"/>
      <path d="M50 89.2L37.4 76.22V44.56L50 31.58L62.6 44.56V76.22L50 89.2ZM50 34.46L40.29 44.56V76.22L50 86.32L59.71 76.22V44.56L50 34.46Z" fill="currentColor"/>
    </svg>
  );
}


export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-3 text-xl font-bold font-headline ${className}`}>
      <LogoIcon className="size-8 text-primary" />
      <span>Ashan Tech Labs</span>
    </Link>
  );
}
