'use client';

import { Code, Cpu, Cloud, PenTool, CheckCircle } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Service } from '@/lib/definitions';
import { useEffect, useState } from 'react';

const allServices: Service[] = [
  {
    icon: Code,
    title: 'Custom Web Development',
    description: 'We build bespoke, high-performance web applications from the ground up, tailored to your unique business logic and user needs.',
    details: [
      'Full-stack application development',
      'Scalable backend architectures',
      'Modern front-end frameworks (React, Next.js)',
      'E-commerce and platform solutions',
    ],
  },
  {
    icon: Cpu,
    title: 'Artificial Intelligence Solutions',
    description: 'Integrate the power of AI into your business. We develop intelligent systems to automate tasks, derive insights, and create innovative products.',
    details: [
      'Machine learning model development',
      'Natural Language Processing (NLP)',
      'Computer vision systems',
      'Predictive analytics and data insights',
    ],
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps Engineering',
    description: 'Leverage the cloud for scalability, reliability, and efficiency. We design, build, and manage robust cloud infrastructure and CI/CD pipelines.',
    details: [
      'Multi-cloud strategy (AWS, GCP, Azure)',
      'Infrastructure as Code (IaC)',
      'Containerization (Docker, Kubernetes)',
      'Automated CI/CD pipelines',
    ],
  },
  {
    icon: PenTool,
    title: 'UI/UX & Product Design',
    description: 'Create intuitive and beautiful digital products that your users will love. Our design process is user-centered and data-driven.',
    details: [
      'User research and journey mapping',
      'Wireframing and interactive prototyping',
      'User interface design systems',
      'Usability testing and analysis',
    ],
  },
];


export default function ServicesPage() {
    const [services, setServices] = useState<Service[]>([]);

    useEffect(() => {
        setServices([...allServices, ...allServices]);
    }, []);


  return (
    <div className="container mx-auto px-4 py-16">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          Our Services
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
          From initial concept to final deployment, we offer a comprehensive suite of technology services to bring your vision to life.
        </p>
      </section>

      <div className="mt-12 relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,_black_10%,_black_90%,transparent_100%)]">
            <div className="flex w-max animate-scroll">
              {services.map((service, index) => (
                <div key={`${service.title}-${index}`} className="w-[420px] flex-shrink-0 px-4">
                  <Card className="flex h-full flex-col">
                    <CardHeader className="flex-row items-start gap-4">
                      <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
                         <service.icon className="size-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl">{service.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="mb-6 text-muted-foreground">{service.description}</p>
                      <ul className="space-y-3">
                        {service.details.map((detail) => (
                          <li key={detail} className="flex items-start">
                            <CheckCircle className="mr-3 mt-1 size-5 shrink-0 text-primary" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
    </div>
  );
}
