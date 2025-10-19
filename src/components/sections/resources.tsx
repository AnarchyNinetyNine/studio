import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { BookOpen, Newspaper, Wrench } from 'lucide-react';
import Link from 'next/link';

const resources = [
  {
    icon: <BookOpen className="h-10 w-10 text-accent" />,
    title: 'Research Papers',
    description: 'Access our latest peer-reviewed research papers and publications on cutting-edge topics.',
    link: '#',
  },
  {
    icon: <Newspaper className="h-10 w-10 text-accent" />,
    title: 'Industry Articles',
    description: 'Stay informed with our insightful articles and analysis on technology trends and news.',
    link: '#',
  },
  {
    icon: <Wrench className="h-10 w-10 text-accent" />,
    title: 'Open Source Tools',
    description: 'Explore and contribute to our open-source projects and tools developed for the community.',
    link: '#',
  },
];

export default function ResourcesSection() {
  return (
    <section id="resources" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary">
            Valuable Resources
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary-foreground/80">
            Empowering the community with knowledge and tools to drive progress.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {resources.map((resource) => (
            <Link href={resource.link} key={resource.title}>
              <Card className="h-full flex flex-col text-center items-center p-6 transition-all duration-300 hover:shadow-xl hover:bg-background hover:-translate-y-2">
                <CardHeader className="p-0">
                  {resource.icon}
                  <CardTitle className="font-headline text-xl mt-4">
                    {resource.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-2">
                  <CardDescription>{resource.description}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
