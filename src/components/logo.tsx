import Link from 'next/link';
import Image from 'next/image';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 text-xl font-bold font-headline ${className}`}>
      <Image 
        src="https://storage.googleapis.com/aifirebase-1.appspot.com/user-uploads/LfxzPZ5C0kQ6nJqT_JgL/ashan-logo-blue.png" 
        alt="Ashan Tech Labs Logo" 
        width={40} 
        height={40}
        className="size-10"
      />
      <span className="text-lg font-semibold">Ashan TechLabs</span>
    </Link>
  );
}
