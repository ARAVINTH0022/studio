import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight, Code, Cpu, Cloud } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import BlogPostCard from '@/components/blog-post-card';
import { getPosts } from '@/lib/blog-data';

const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

export default async function Home() {
  const latestPosts = (await getPosts()).slice(0, 2);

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
  ];

  return (
    <div className="flex flex-col">
       <section className="relative flex h-[80vh] w-full items-center justify-center overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover opacity-20"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div 
          className="relative z-10 flex flex-col items-center justify-center text-center text-foreground p-4"
          style={{ transformStyle: 'preserve-3d', transform: 'perspective(1000px)' }}
        >
          <div
            className="rounded-lg border bg-background/50 p-8 shadow-2xl backdrop-blur-sm"
            style={{ transform: 'rotateY(-10deg) rotateX(10deg)' }}
          >
            <h1 className="text-4xl font-bold md:text-6xl text-primary" style={{ textShadow: '0 0 15px hsl(var(--primary))' }}>
              Innovating for a Digital Future
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl text-foreground/80">
              Ashan Tech Labs pioneers transformative technology solutions, blending creativity with cutting-edge engineering to shape tomorrow's digital landscape.
            </p>
            <Button asChild className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
              <Link href="/services">Our Services</Link>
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
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {services.map((service, index) => (
              <Card key={index} className="flex flex-col text-center">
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
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {latestPosts.map((post) => (
              <BlogPostCard key={post.slug} post={post} />
            ))}
          </div>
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
