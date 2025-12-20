
'use client';

import { cn } from '@/lib/utils';
import React from 'react';

export function InfiniteScroller({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent_0,black_128px,black_calc(100%-128px),transparent_100%)]',
        className
      )}
    >
      <div className="flex w-max animate-scroll group-hover:[animation-play-state:paused]">
        {[...Array(2)].map((_, i) => (
          <div
            key={i}
            className="flex shrink-0 justify-around [animation-direction:reverse] group-hover:[animation-play-state:paused]"
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
