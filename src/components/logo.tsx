import Link from 'next/link';

function LogoIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="50" cy="50" r="50" fill="currentColor" />
      <path
        d="M25 75V70H35V55H25V50H45V75H35V80H65V75H55V50H75V55H65V70H75V75H65V80H80V75H75V45H80V40H20V45H25V75Z"
        fill="white"
        transform="scale(0.9) translate(6, -2)"
      />
      <path
        d="M42.5 60H57.5L50 47.5L42.5 60Z"
        fill="currentColor"
      />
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
