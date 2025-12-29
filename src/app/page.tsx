
'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Code, Cpu, Cloud, PenTool } from 'lucide-react';
import BlogPostCard from '@/components/blog-post-card';
import { getPosts } from '@/lib/blog-data';
import { Globe } from '@/components/ui/globe';
import { useEffect, useState } from 'react';
import type { Post } from '@/lib/definitions';
import { InfiniteScroller } from '@/components/ui/infinite-scroller';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const [latestPosts, setLatestPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      setIsLoading(true);
      const posts = await getPosts();
      setLatestPosts(posts.slice(0, 3));
      setIsLoading(false);
    }
    fetchPosts();
  }, []);

  const services = [
    {
      icon: <Code className="size-8 text-primary" />,
      title: 'Web Development',
      description: 'Crafting responsive, high-performance websites and applications tailored to your business needs.',
    },
    {
      icon: <Cpu className="size-8 text-primary" />,
      title: 'AI Solutions',
      description: 'Leveraging artificial intelligence to build smart solutions that automate processes and drive growth.',
    },
    {
      icon: <Cloud className="size-8 text-primary" />,
      title: 'Cloud Services',
      description: 'Providing scalable and secure cloud infrastructure to power your applications and services.',
    },
    {
      icon: <PenTool className="size-8 text-primary" />,
      title: 'UI/UX Design',
      description: 'Creating intuitive and beautiful digital products that your users will love, centered on user experience.',
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative flex w-full flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-grid-pattern opacity-20 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
        <div className="relative z-10 flex h-[500px] w-full flex-col items-center justify-center p-4 text-center md:h-[600px]">
           <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative h-[120%] w-[120%] max-w-6xl">
              <Globe />
            </div>
          </div>
          <div className="relative z-20">
            <h1 className="whitespace-nowrap text-4xl font-bold leading-tight text-white globe-shadow animate-pop-in md:text-5xl lg:text-6xl">
              Unleashing Innovation
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Innovating for a Digital Future.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-bold md:text-4xl">
            What We Offer
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted-foreground">
            We provide a suite of services designed to elevate your digital presence and operational efficiency.
          </p>
          <div className="mt-12">
            <InfiniteScroller>
              {services.map((service, index) => (
                <Card key={index} className="mx-4 flex h-full w-[350px] flex-col text-center">
                  <CardHeader>
                    <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10">
                      {service.icon}
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </InfiniteScroller>
          </div>
        </div>
      </section>

      <section id="blog" className="bg-muted/50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-bold md:text-4xl">
            From Our Blog
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted-foreground">
            Stay updated with the latest trends and insights in technology and innovation.
          </p>
           {isLoading ? (
              <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {/* Placeholder for skeleton loaders if desired */}
              </div>
           ) : latestPosts.length > 0 ? (
            <div className="mt-12">
              <InfiniteScroller>
                {latestPosts.map((post) => (
                  <div key={post.slug} className="w-[380px] px-4">
                    <BlogPostCard post={post} />
                  </div>
                ))}
              </InfiniteScroller>
            </div>
            ) : (
            <div className="mt-12 text-center text-muted-foreground">
                <p>No recent posts. Check back soon!</p>
            </div>
            )}
            <div className="mt-12 text-center">
                <Button asChild>
                    <Link href="/blog">
                        View All Posts <ArrowRight className="ml-2" />
                    </Link>
                </Button>
            </div>
        </div>
      </section>

      <section id="about" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              Ashan Tech Labs
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Founded on the principles of innovation and excellence, Ashan Tech Labs is dedicated to solving complex challenges with elegant technological solutions. Our team of experts is passionate about pushing the boundaries of what's possible.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
