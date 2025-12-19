
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import BlogPostCard from '@/components/blog-post-card';
import { getPosts } from '@/lib/blog-data';
import { useEffect, useState } from 'react';
import type { Post } from '@/lib/definitions';

export default function BlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    async function fetchPosts() {
      const allPosts = await getPosts();
      // Duplicate for a seamless loop
      setPosts([...allPosts, ...allPosts]);
    }
    fetchPosts();
  }, []);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col items-start justify-between gap-4 border-b pb-6 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            The Ashan Tech Labs Blog
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Insights, tutorials, and thoughts on technology and innovation.
          </p>
        </div>
        <Button asChild>
          <Link href="/blog/new">
            <PlusCircle className="mr-2 size-4" />
            Create New Post
          </Link>
        </Button>
      </div>

      {posts.length > 0 ? (
         <div className="mt-12 relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,_black_10%,_black_90%,transparent_100%)]">
            <div className="flex w-max animate-scroll">
              {posts.map((post, index) => (
                <div key={`${post.slug}-${index}`} className="w-[380px] flex-shrink-0 px-4">
                   <BlogPostCard post={post} />
                </div>
              ))}
            </div>
          </div>
      ) : (
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-semibold">No posts yet</h2>
          <p className="mt-2 text-muted-foreground">
            Check back later for new articles, or create the first one!
          </p>
        </div>
      )}
    </div>
  );
}
