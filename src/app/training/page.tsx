
'use client';

import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle, Users, Calendar, BarChart, ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const programs = [
  {
    title: 'Certified AI & Machine Learning Professional',
    duration: '12 Weeks',
    level: 'Intermediate',
    description: 'A comprehensive program covering everything from foundational concepts to advanced neural networks and model deployment. Perfect for aspiring data scientists and AI specialists.',
    modules: [
      'Python for Data Science',
      'Supervised & Unsupervised Learning',
      'Deep Learning with TensorFlow',
      'Natural Language Processing (NLP)',
      'Model Deployment & MLOps',
    ]
  },
  {
    title: 'Cybersecurity Analyst & Threat Intelligence',
    duration: '16 Weeks',
    level: 'Advanced',
    description: 'Become an elite cybersecurity defender. This program focuses on advanced threat detection, incident response, digital forensics, and proactive threat intelligence.',
     modules: [
      'Advanced Network Security',
      'Malware Analysis & Reverse Engineering',
      'Cyber Threat Intelligence (CTI)',
      'Incident Response & Forensics',
      'Security Compliance & Frameworks (ISO 27001, NIST)',
    ]
  },
   {
    title: 'Certified Blockchain Developer',
    duration: '10 Weeks',
    level: 'Intermediate',
    description: 'Master the art of decentralized application development. This course covers smart contract creation, DeFi protocols, and the intricacies of blockchain architecture.',
     modules: [
      'Blockchain Fundamentals & Cryptography',
      'Solidity & Smart Contract Development',
      'Building Decentralized Applications (dApps)',
      'DeFi Protocols & Concepts',
      'Security Best Practices for Smart Contracts',
    ]
  }
];

export default function TrainingPage() {

    const heroImage = PlaceHolderImages.find((img) => img.id === 'activity-training');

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
                        Professional Training Programs
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-white/80">
                        Advance your career with our specialized, industry-recognized training and certification programs.
                    </p>
                </div>
            </div>
        </section>
        
        <section className="py-16 lg:py-24 bg-secondary">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-12">
                    {programs.map((program, index) => (
                        <Card key={index} className="overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl">
                           <div className="grid md:grid-cols-3">
                               <div className="p-8 bg-card flex flex-col md:col-span-2">
                                  <CardHeader className="p-0">
                                      <CardTitle className="font-headline text-2xl md:text-3xl text-primary">{program.title}</CardTitle>
                                      <CardDescription className="text-base mt-2">
                                          {program.description}
                                      </CardDescription>
                                  </CardHeader>
                                  <CardContent className="p-0 flex-grow mt-6">
                                      <h3 className='font-headline text-lg font-semibold mb-4'>Program Modules</h3>
                                      <Accordion type="single" collapsible className="w-full">
                                          {program.modules.map((module, i) => (
                                              <AccordionItem key={i} value={`item-${i}`} className="border-b-0">
                                                  <AccordionTrigger className="py-2 text-base hover:no-underline [&[data-state=open]]:text-accent">
                                                      <div className="flex items-center gap-3">
                                                          <CheckCircle className="h-5 w-5 text-accent/80" /> 
                                                          <span>{module}</span>
                                                      </div>
                                                  </AccordionTrigger>
                                                  <AccordionContent className="pl-8 text-muted-foreground">
                                                     Detailed content for this module will be available upon enrollment.
                                                  </AccordionContent>
                                              </AccordionItem>
                                          ))}
                                      </Accordion>
                                  </CardContent>
                               </div>
                               <div className="bg-secondary/70 p-8 flex flex-col justify-between">
                                    <div className="space-y-6">
                                        <div>
                                            <h4 className="font-semibold text-secondary-foreground/80 flex items-center gap-2"><Calendar className="h-5 w-5 text-accent" /> Duration</h4>
                                            <p className="font-bold text-lg text-foreground">{program.duration}</p>
                                        </div>
                                         <div>
                                            <h4 className="font-semibold text-secondary-foreground/80 flex items-center gap-2"><BarChart className="h-5 w-5 text-accent" /> Skill Level</h4>
                                            <p className="font-bold text-lg text-foreground">{program.level}</p>
                                        </div>
                                         <div>
                                            <h4 className="font-semibold text-secondary-foreground/80 flex items-center gap-2"><Users className="h-5 w-5 text-accent" /> Target Audience</h4>
                                            <p className="font-bold text-lg text-foreground">Aspiring & Current Tech Professionals</p>
                                        </div>
                                    </div>
                                    <Button size="lg" className="w-full mt-8">
                                        Enroll Now <ArrowRight className="ml-2" />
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
