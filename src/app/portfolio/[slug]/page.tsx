import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getProject } from '@/lib/portfolio-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowLeft, ExternalLink } from 'lucide-react';

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params.slug);

  if (!project) {
    notFound();
  }

  const projectImage = PlaceHolderImages.find((img) => img.id === project.image);

  return (
    <article className="container mx-auto max-w-4xl px-4 py-16">
      <div className="mb-8">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/portfolio">
            <ArrowLeft className="mr-2 size-4" />
            Back to Portfolio
          </Link>
        </Button>
        <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl">
          {project.title}
        </h1>
        <div className="flex flex-wrap items-center gap-2">
            {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                {tag}
                </Badge>
            ))}
        </div>
      </div>

      {projectImage && (
        <div className="relative mb-8 h-80 w-full overflow-hidden rounded-lg shadow-lg md:h-96">
          <Image
            src={projectImage.imageUrl}
            alt={project.title}
            fill
            priority
            className="object-cover"
            data-ai-hint={projectImage.imageHint}
          />
        </div>
      )}

      <div
        className="prose prose-lg max-w-none dark:prose-invert"
      >
        <p>{project.description}</p>
      </div>

      <div className="mt-12 border-t pt-8">
        <Button asChild>
            {/* The project URL can be an external link in a real scenario */}
            <Link href={project.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 size-4" />
                Visit Project
            </Link>
        </Button>
      </div>
    </article>
  );
}
