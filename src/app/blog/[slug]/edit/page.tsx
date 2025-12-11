import { notFound } from 'next/navigation';
import BlogEditor from '@/components/blog-editor';
import { getPost } from '@/lib/blog-data';

type EditPostPageProps = {
  params: {
    slug: string;
  };
};

export default async function EditPostPage({ params }: EditPostPageProps) {
  const post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <BlogEditor post={post} />
    </div>
  );
}
