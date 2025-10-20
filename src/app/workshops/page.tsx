
'use client';

import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, User, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const workshops = [
  {
    title: 'Applied AI for Business Leaders',
    instructor: 'Dr. Evelyn Reed',
    date: 'December 5, 2025',
    location: 'Virtual Event',
    description: 'A non-technical workshop for managers and executives to understand how to leverage AI for business growth, identify opportunities, and manage AI projects.',
  },
  {
    title: 'Advanced Penetration Testing',
    instructor: 'Marcus "Glitch" Chen',
    date: 'January 15, 2026',
    location: 'Innovation Center Labs',
    description: 'Dive deep into ethical hacking techniques. This hands-on workshop covers advanced network, web application, and wireless penetration testing methodologies.',
  },
  {
    title: 'Building Scalable IoT Solutions with Edge Computing',
    instructor: 'Prof. Ibrahim OUAHBI',
    date: 'February 22, 2026',
    location: 'Tech Hub Convention Center',
    description: 'Learn to design and deploy robust IoT architectures that process data at the edge, reducing latency and improving reliability for industrial applications.',
  },
    {
    title: 'DeFi & Smart Contract Development',
    instructor: 'Prof. Khalid EL MAKKAOUI',
    date: 'March 18, 2026',
    location: 'Virtual Event',
    description: 'An intensive, code-first workshop on developing, testing, and deploying secure smart contracts on the Ethereum blockchain and building decentralized applications.',
  },
];

export default function WorkshopsPage() {

    const heroImage = PlaceHolderImages.find((img) => img.id === 'activity-workshop');

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <section className="relative py-20 lg:py-32 slanted-bottom">
            {heroImage && (
                <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                />
            )}
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative container mx-auto px-4 md:px-6">
                <div className="text-center text-white pb-16">
                    <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl text-white">
                        Interactive Workshops
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-white/80">
                        Engage in hands-on learning experiences with industry experts to gain practical, real-world skills.
                    </p>
                </div>
            </div>
        </section>

        <section className="py-16 lg:py-24 bg-secondary">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-8 md:grid-cols-2">
                    {workshops.map((workshop, index) => (
                        <Card key={index} className="group flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl text-primary">{workshop.title}</CardTitle>
                                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground pt-2">
                                    <span className="flex items-center gap-2"><User className="h-4 w-4" /> {workshop.instructor}</span>
                                    <span className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {workshop.date}</span>
                                    <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {workshop.location}</span>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <CardDescription className="text-base">
                                    {workshop.description}
                                </CardDescription>
                            </CardContent>
                             <CardContent>
                                <Button className="w-full sm:w-auto">
                                    Register Now <ArrowRight className="ml-2" />
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
