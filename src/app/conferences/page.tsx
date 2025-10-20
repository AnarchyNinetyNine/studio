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

const conferences = [
  {
    classification: 'Flagship Event',
    title: 'Innovate AI 2025',
    speaker: 'Dr. Evelyn Reed',
    speakerJob: 'Chief AI Scientist @ FutureSys',
    description:
      'Join us for our flagship conference on Artificial Intelligence. Discover the latest breakthroughs in machine learning, neural networks, and quantum computing. A confluence of the brightest minds in AI.',
    date: 'October 25-27, 2025',
    location: 'Tech Hub Convention Center',
  },
  {
    classification: 'Cybersecurity Summit',
    title: 'CyberShield 2025',
    speaker: 'Marcus "Glitch" Chen',
    speakerJob: 'Ethical Hacker & Security Analyst',
    description:
      'A deep dive into the world of cybersecurity. This summit covers everything from threat intelligence and ethical hacking to blockchain security and data privacy strategies in the age of AI.',
    date: 'November 15, 2025',
    location: 'Virtual Event',
  },
  {
    classification: 'Developer Workshop',
    title: 'IoT Fusion 2026',
    speaker: 'Prof. Ibrahim OUAHBI',
    speakerJob: 'IoT & Embedded Systems Expert',
    description:
      'A hands-on workshop for developers and engineers. Learn to build and deploy scalable IoT solutions, connect smart devices, and analyze real-time data to drive industrial automation.',
    date: 'January 20, 2026',
    location: 'Innovation Center Labs',
  },
   {
    classification: 'Blockchain Forum',
    title: 'Decentralized Future 2026',
    speaker: 'Prof. Khalid EL MAKKAOUI',
    speakerJob: 'Blockchain & Distributed Ledger Researcher',
    description:
      'Explore the transformative potential of blockchain technology beyond cryptocurrencies. This forum will feature discussions on decentralized finance (DeFi), non-fungible tokens (NFTs), and supply chain management.',
    date: 'March 12-13, 2026',
    location: 'Grand Hyatt Hotel',
  },
];

export default function ConferencesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <section className="py-20 lg:py-32 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl text-primary">
                Annual Tech Conferences
              </h1>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary-foreground/80">
                A journey through our upcoming events shaping the future of
                technology.
              </p>
            </div>

            <div className="relative">
              {/* The timeline line */}
              <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>

              {conferences.map((event, index) => (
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
                      <Card className="group transition-all duration-300 hover:shadow-xl hover:border-accent hover:-translate-y-1">
                        <CardHeader className="relative">
                           <Badge
                            variant="outline"
                            className="absolute top-4 right-4 border-accent text-accent"
                          >
                            {event.classification}
                          </Badge>
                          <CardTitle className="font-headline text-2xl mt-2 leading-snug text-primary">
                            {event.title}
                          </CardTitle>
                           <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                             <span className='flex items-center gap-2'>
                                <Calendar className="h-4 w-4" /> {event.date}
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
                           <Button className="w-full md:w-auto bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                              <Link href="#">
                                Book Now <ArrowRight className="ml-2" />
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
