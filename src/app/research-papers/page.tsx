
'use client';

import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { researchPapers } from '@/lib/research-data';
import { Book, Users, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function ResearchPapersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <section className="relative py-20 lg:py-32 slanted-bottom">
           <Image
              src="https://telescoper.files.wordpress.com/2020/05/papers4400713420191417458.jpeg"
              alt="Research papers background"
              fill
              className="object-cover"
              data-ai-hint="research papers"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative container mx-auto px-4 md:px-6">
                <div className="text-center text-white pb-16">
                    <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl text-white">
                        Research Publications
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-white/80">
                        Explore our contributions to the fields of AI, Cybersecurity, and IoT.
                    </p>
                </div>
            </div>
        </section>

        <section className="py-16 md:py-24 bg-secondary">
            <div className='container mx-auto px-4 md:px-6'>
                <div className="grid gap-8">
                    {researchPapers.map((paper, index) => (
                        <Card key={index} className="group transition-all duration-300 hover:shadow-xl hover:border-accent">
                           <div className="grid md:grid-cols-12 items-center">
                                <div className="md:col-span-1 p-6 text-center">
                                   <Book className="h-12 w-12 text-accent/80 mx-auto" />
                                </div>
                               <div className="md:col-span-8 p-6">
                                  <CardHeader className="p-0">
                                      <CardTitle className="font-headline text-xl md:text-2xl text-primary">
                                        <Link href={paper.link} target="_blank" className="hover:underline">
                                          {paper.title}
                                        </Link>
                                      </CardTitle>
                                  </CardHeader>
                                  <CardContent className="p-0 mt-4">
                                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                                          <Users className="h-4 w-4" />
                                          <span>{paper.authors}</span>
                                      </div>
                                      <CardDescription className="text-base">
                                          {paper.summary}
                                      </CardDescription>
                                  </CardContent>
                               </div>
                               <div className="md:col-span-3 p-6 flex flex-col items-center justify-center border-t md:border-t-0 md:border-l">
                                    <p className='text-sm text-muted-foreground text-center'>{paper.publication}</p>
                                    <p className='text-sm font-bold text-foreground mb-4'>{paper.date}</p>
                                    <Button asChild className='w-full'>
                                        <Link href={paper.link} target="_blank">
                                            View in {paper.sourceType} <ExternalLink className="ml-2" />
                                        </Link>
                                    </Button>
                               </div>
                           </div>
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
