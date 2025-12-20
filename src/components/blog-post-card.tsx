import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import type { Post } from '@/lib/definitions';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type BlogPostCardProps = {
  post: Post;
};

export default function BlogPostCard({ post }: BlogPostCardProps) {
  const postImage = PlaceHolderImages.find((img) => img.id === post.image);
  
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      {postImage && (
        <div className="relative h-48 w-full">
          <Image
            src={postImage.imageUrl}
            alt={post.title}
            fill
            className="object-cover"
            data-ai-hint={postImage.imageHint}
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-xl">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
            {post.title}
          </Link>
        </CardTitle>
        <CardDescription>
          {post.date} &middot; by {post.author}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground line-clamp-3">{post.summary}</p>
      </CardContent>
      <CardFooter>
        <Button asChild variant="link" className="p-0 text-primary">
          <Link href={`/blog/${post.slug}`}>
            Read More <ArrowRight className="ml-2 size-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
