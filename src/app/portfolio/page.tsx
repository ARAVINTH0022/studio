
'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getProjects } from '@/lib/portfolio-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Project } from '@/lib/definitions';
import { InfiniteScroller } from '@/components/ui/infinite-scroller';

export default function PortfolioPage() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    async function fetchProjects() {
      const fetchedProjects = await getProjects();
      setProjects(fetchedProjects);
    }
    fetchProjects();
  }, []);

  if (projects.length === 0) {
    return null;
  }

  return (
    <div className="container mx-auto flex min-h-[80vh] flex-col justify-center px-4 py-16">
      <section className="mb-16 text-center">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          Our Portfolio
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
          A selection of our projects that showcase our expertise and commitment to excellence.
        </p>
      </section>

      <InfiniteScroller>
          {projects.map((project) => {
            const projectImage = PlaceHolderImages.find(
              (img) => img.id === project.image
            );
            return (
                <div key={project.title} className="w-[380px] px-4">
                  <Card className="flex h-full flex-col overflow-hidden">
                    {projectImage && (
                      <div className="relative h-56 w-full">
                        <Image
                          src={projectImage.imageUrl}
                          alt={project.title}
                          fill
                          className="object-cover"
                          data-ai-hint={projectImage.imageHint}
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle>{project.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <CardDescription>{project.description}</CardDescription>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button asChild variant="link" className="p-0 text-primary">
                        <Link href={project.url}>
                          View Project <ArrowRight className="ml-2 size-4" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
            );
          })}
        </InfiniteScroller>
    </div>
  );
}
