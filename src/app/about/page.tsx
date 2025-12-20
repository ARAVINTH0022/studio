import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { TeamMember } from '@/lib/definitions';
import { Rocket, Gem, Handshake } from 'lucide-react';

const missionImage = PlaceHolderImages.find((img) => img.id === 'about-us-mission');

export default function AboutPage() {
  const team: Omit<TeamMember, 'image'>[] = [
    { name: 'Anandkumar', role: 'Managing Director' },
    { name: 'Mohan Raj', role: 'Executive Director' },
    { name: 'Aravinth Murugan', role: 'Associate Director' },
  ];

  const values = [
    {
      icon: <Rocket className="size-8 text-primary" />,
      title: 'Innovation',
      description: 'We constantly push the boundaries of technology to create novel solutions for complex problems.',
    },
    {
      icon: <Gem className="size-8 text-primary" />,
      title: 'Excellence',
      description: 'We are committed to the highest standards of quality and craftsmanship in everything we do.',
    },
    {
      icon: <Handshake className="size-8 text-primary" />,
      title: 'Collaboration',
      description: 'We believe the best results come from working closely with our clients and partners.',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          Ashan Tech Labs
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
          We are a team of passionate innovators, engineers, and visionaries dedicated to harnessing the power of technology to build a better future.
        </p>
      </section>

      <section className="mt-16 grid gap-8 md:grid-cols-2 md:items-center">
        <div className="prose prose-lg max-w-none dark:prose-invert">
          <h2 className="text-3xl font-bold">Our Mission</h2>
          <p>
            Our mission is to empower businesses and individuals through transformative technology. We strive to create intelligent, efficient, and elegant solutions that not only solve today's challenges but also anticipate the needs of tomorrow. By blending deep technical expertise with a human-centered approach, we aim to make technology more accessible, powerful, and beneficial for everyone.
          </p>
        </div>
        {missionImage && (
          <div className="relative h-80 w-full overflow-hidden rounded-lg shadow-lg">
            <Image
              src={missionImage.imageUrl}
              alt={missionImage.description}
              fill
              className="object-cover"
              data-ai-hint={missionImage.imageHint}
            />
          </div>
        )}
      </section>

      <section className="mt-16">
        <h2 className="text-center text-3xl font-bold">Our Core Values</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {values.map((value) => (
            <Card key={value.title}>
              <CardHeader className="items-center text-center">
                 <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10">
                    {value.icon}
                  </div>
                <CardTitle>{value.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-center text-3xl font-bold">Meet Our Team</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <Card
              key={member.name}
              className="animate-fade-in text-center"
              style={{ animationDelay: `${i * 150}ms`, animationFillMode: 'both' }}
            >
              <CardHeader>
                <CardTitle>{member.name}</CardTitle>
                <CardDescription>{member.role}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
