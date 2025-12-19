
'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight, Code, Cpu, Cloud, PenTool } from 'lucide-react';
import BlogPostCard from '@/components/blog-post-card';
import { getPosts } from '@/lib/blog-data';
import { Globe } from '@/components/ui/globe';
import { useEffect, useState } from 'react';
import type { Post } from '@/lib/definitions';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [latestPosts, setLatestPosts] = useState<Post[]>([]);

  useEffect(() => {
    async function fetchPosts() {
      const posts = await getPosts();
      const latest = posts.slice(0, 4);
      // Duplicate for a seamless loop
      setLatestPosts([...latest, ...latest]);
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
       <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-grid-pattern opacity-20 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
        <div className="relative z-10 flex flex-col items-center justify-center text-center p-4">
          <div className="relative mb-8 h-[400px] w-[400px] md:h-[600px] md:w-[600px]">
            <div className="absolute inset-0 z-0 animate-pulse-slow rounded-full bg-primary/20 blur-3xl"></div>
            <Globe />
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-4xl text-foreground globe-shadow">
              Unleashing Innovation
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl text-muted-foreground">
              Innovating for a Digital Future.
            </p>
             <Button asChild className="mt-8" size="lg">
              <Link href="#services">Our Services</Link>
            </Button>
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
          <div className="mt-12 relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,_black_10%,_black_90%,transparent_100%)]">
            <div className="flex w-max animate-scroll">
              {[...services, ...services].map((service, index) => (
                <div key={index} className="w-[350px] flex-shrink-0 px-4">
                  <Card className="flex h-full flex-col text-center">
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
                </div>
              ))}
            </div>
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
           {latestPosts.length > 0 ? (
            <div className="mt-12 relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,_black_10%,_black_90%,transparent_100%)]">
                <div className="flex w-max animate-scroll">
                {latestPosts.map((post, index) => (
                    <div key={`${post.slug}-${index}`} className="w-[380px] flex-shrink-0 px-4">
                    <BlogPostCard post={post} />
                    </div>
                ))}
                </div>
            </div>
            ) : (
            <div className="mt-12 grid gap-8 md:grid-cols-2">
                {/* Skeleton loader can be placed here */}
            </div>
            )}
          <div className="mt-12 text-center">
            <Button asChild variant="link" className="text-lg text-primary">
              <Link href="/blog">
                View All Posts <ArrowRight className="ml-2 size-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="about" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              About Ashan Tech Labs
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Founded on the principles of innovation and excellence, Ashan Tech Labs is dedicated to solving complex challenges with elegant technological solutions. Our team of experts is passionate about pushing the boundaries of what's possible.
            </p>
            <Button asChild className="mt-8" size="lg">
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
