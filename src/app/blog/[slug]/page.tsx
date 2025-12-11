import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getPost } from '@/lib/blog-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Calendar, User, Pencil } from 'lucide-react';

type PostPageProps = {
  params: {
    slug: string;
  };
};

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  const postImage = PlaceHolderImages.find((img) => img.id === post.image);

  return (
    <article className="container mx-auto max-w-4xl px-4 py-16">
      <div className="mb-8">
        <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground">
          <div className="flex items-center gap-2">
            <User className="size-4" />
            <span>{post.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="size-4" />
            <time dateTime={post.date}>{post.date}</time>
          </div>
        </div>
      </div>

      {postImage && (
        <div className="relative mb-8 h-80 w-full overflow-hidden rounded-lg shadow-lg md:h-96">
          <Image
            src={postImage.imageUrl}
            alt={post.title}
            fill
            priority
            className="object-cover"
            data-ai-hint={postImage.imageHint}
          />
        </div>
      )}

      <div
        className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-headline"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
      
      <div className="mt-12 border-t pt-8 text-center">
        <Button asChild>
          <Link href={`/blog/${post.slug}/edit`}>
            <Pencil className="mr-2 size-4" />
            Edit this Post
          </Link>
        </Button>
      </div>
    </article>
  );
}
