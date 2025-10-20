
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Calendar, MapPin, Mic, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import Image from 'next/image';

type Conference = {
  classification: string;
  title: string;
  speaker: string;
  speakerJob: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  status?: 'Upcoming' | 'Ongoing' | 'Passed';
};

const initialConferences: Conference[] = [
  {
    classification: 'Flagship Event',
    title: 'Innovate AI 2025',
    speaker: 'Dr. Evelyn Reed',
    speakerJob: 'Chief AI Scientist @ FutureSys',
    description:
      'Join us for our flagship conference on Artificial Intelligence. Discover the latest breakthroughs in machine learning, neural networks, and quantum computing. A confluence of the brightest minds in AI.',
    startDate: '2025-10-25',
    endDate: '2025-10-27',
    location: 'Tech Hub Convention Center',
  },
  {
    classification: 'Cybersecurity Summit',
    title: 'CyberShield 2025',
    speaker: 'Marcus "Glitch" Chen',
    speakerJob: 'Ethical Hacker & Security Analyst',
    description:
      'A deep dive into the world of cybersecurity. This summit covers everything from threat intelligence and ethical hacking to blockchain security and data privacy strategies in the age of AI.',
    startDate: '2025-11-15',
    endDate: '2025-11-15',
    location: 'Virtual Event',
  },
  {
    classification: 'Developer Workshop',
    title: 'IoT Fusion 2026',
    speaker: 'Prof. Ibrahim OUAHBI',
    speakerJob: 'IoT & Embedded Systems Expert',
    description:
      'A hands-on workshop for developers and engineers. Learn to build and deploy scalable IoT solutions, connect smart devices, and analyze real-time data to drive industrial automation.',
    startDate: '2026-01-20',
    endDate: '2026-01-20',
    location: 'Innovation Center Labs',
  },
  {
    classification: 'Blockchain Forum',
    title: 'Decentralized Future 2026',
    speaker: 'Prof. Khalid EL MAKKAOUI',
    speakerJob: 'Blockchain & Distributed Ledger Researcher',
    description:
      'Explore the transformative potential of blockchain technology beyond cryptocurrencies. This forum will feature discussions on decentralized finance (DeFi), non-fungible tokens (NFTs), and supply chain management.',
    startDate: '2026-03-12',
    endDate: '2026-03-13',
    location: 'Grand Hyatt Hotel',
  },
  {
    classification: 'Past Conference',
    title: 'Web Dev Summit 2024',
    speaker: 'Alex Johnson',
    speakerJob: 'Lead Frontend Engineer @ Vercel',
    description: 'A look back at the groundbreaking trends in web development from 2024.',
    startDate: '2024-05-10',
    endDate: '2024-05-12',
    location: 'San Francisco, CA',
  },
];

const getEventStatus = (
  startDate: string,
  endDate: string
): 'Upcoming' | 'Ongoing' | 'Passed' => {
  const now = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);
  end.setHours(23, 59, 59, 999); // Include the whole end day

  if (now < start) {
    return 'Upcoming';
  } else if (now >= start && now <= end) {
    return 'Ongoing';
  } else {
    return 'Passed';
  }
};

const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
};

const getStatusBadgeClass = (status: Conference['status']) => {
  switch (status) {
    case 'Upcoming':
      return 'bg-blue-100 text-blue-800 border-blue-300';
    case 'Ongoing':
      return 'bg-green-100 text-green-800 border-green-300 animate-pulse';
    case 'Passed':
      return 'bg-red-100 text-red-800 border-red-300';
    default:
      return '';
  }
};

export default function ConferencesPage() {
  const [sortedConferences, setSortedConferences] = useState<Conference[]>([]);

  useEffect(() => {
    const conferencesWithStatus = initialConferences.map((event) => ({
      ...event,
      status: getEventStatus(event.startDate, event.endDate),
    }));

    const sorted = conferencesWithStatus.sort(
      (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
    );

    setSortedConferences(sorted);
  }, []);
  
  const getFullDate = (startDate: string, endDate: string) => {
    if (startDate === endDate) return formatDate(startDate);
    return `${formatDate(startDate)} - ${formatDate(endDate)}`;
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <section className="relative py-20 lg:py-32 bg-secondary slanted-bottom">
          <Image
              src="https://th.bing.com/th/id/R.273d7437f5b548ebfa8691c9325254b5?rik=UBdUt%2bpIMabc9Q&riu=http%3a%2f%2flpcazure.laspositascollege.edu%2fgv%2fpdc%2fassets%2fimages%2fconference.jpg&ehk=fjc6tVNn7zUHRaDWejyUnYnFi4aaGyjzNcB7IxH3Wus%3d&risl=&pid=ImgRaw&r=0"
              alt="Conference header"
              fill
              className="object-cover"
              data-ai-hint="conference audience"
            />
             <div className="absolute inset-0 bg-black/50" />
          <div className="relative container mx-auto px-4 md:px-6">
            <div className="text-center text-white pb-16">
              <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl text-white">
                Annual Tech Conferences
              </h1>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-white/80">
                A journey through our upcoming events shaping the future of
                technology.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-secondary">
            <div className="container mx-auto px-4 md:px-6">
                <div className="relative">
                {/* The timeline line */}
                <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>

                {sortedConferences.map((event, index) => (
                    <div key={index} className="relative mb-12">
                    <div className="absolute left-1/2 top-8 h-6 w-6 rounded-full bg-accent border-4 border-secondary -translate-x-1/2"></div>
                    <div
                        className={`relative flex items-center ${
                        index % 2 === 0 ? 'justify-start' : 'justify-end'
                        }`}
                    >
                        <div
                        className={`w-full md:w-1/2 ${
                            index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                        }`}
                        >
                        <Card className={cn("group transition-all duration-300 hover:shadow-xl hover:border-accent hover:-translate-y-1", {'opacity-70': event.status === 'Passed'})}>
                            <CardHeader className="relative">
                            <div className='flex justify-between items-start'>
                                <Badge
                                    variant="outline"
                                    className="border-accent text-accent"
                                >
                                    {event.classification}
                                </Badge>
                                {event.status && (
                                    <Badge
                                    className={cn('font-bold', getStatusBadgeClass(event.status))}
                                    >
                                    {event.status}
                                    </Badge>
                                )}
                            </div>
                            <CardTitle className="font-headline text-2xl mt-2 leading-snug text-primary">
                                {event.title}
                            </CardTitle>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                                <span className='flex items-center gap-2'>
                                    <Calendar className="h-4 w-4" /> {getFullDate(event.startDate, event.endDate)}
                                </span>
                                <span className='flex items-center gap-2'>
                                    <MapPin className="h-4 w-4" /> {event.location}
                                </span>
                            </div>
                            </CardHeader>
                            <CardContent>
                            <div className="border-t pt-4">
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground/90">
                                <Mic className="h-4 w-4 text-accent" />
                                <span>{event.speaker}</span>
                                <span className="text-muted-foreground font-normal italic">
                                    ({event.speakerJob})
                                </span>
                                </div>
                                <CardDescription className="mt-4 text-base">
                                {event.description}
                                </CardDescription>
                            </div>
                            </CardContent>
                            <CardContent>
                            <Button className="w-full md:w-auto bg-accent text-accent-foreground hover:bg-accent/90" asChild disabled={event.status === 'Passed'}>
                                <Link href="#">
                                    {event.status === 'Passed' ? 'Event Ended' : 'Book Now'} <ArrowRight className="ml-2" />
                                </Link>
                                </Button>
                            </CardContent>
                        </Card>
                        </div>
                    </div>
                    </div>
                ))}
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
