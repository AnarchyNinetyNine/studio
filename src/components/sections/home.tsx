import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Award, Book, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import Counter from '@/components/counter';


const stats = [
  {
    icon: <Award className="h-8 w-8 text-accent" />,
    value: 1,
    postfix: '+',
    label: 'Year of Innovation',
    href: null,
  },
  {
    icon: <Book className="h-8 w-8 text-accent" />,
    value: 24,
    postfix: '+',
    label: 'Research Papers',
    href: '/research-papers',
  },
  {
    icon: <Users className="h-8 w-8 text-accent" />,
    value: 150,
    postfix: '+',
    label: 'Professionals Trained',
    href: null,
  },
];

export default function HomeSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <section
      id="home"
      className="relative flex h-screen min-h-[700px] w-full items-center"
    >
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-transparent" />
      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="max-w-3xl text-left text-primary-foreground">
          <h1 className="font-headline text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            MICIAC
          </h1>
          <p className="mt-4 max-w-2xl text-lg sm:text-xl md:text-2xl font-body">
            Moroccan innovation center for Information technology, Artificial
            intelligence, and Cybersecurity
          </p>
          <p className="mt-6 max-w-3xl text-base sm:text-lg text-primary-foreground/90">
            Pioneering the future of technology through innovation, research,
            and collaboration.
          </p>
          <div className="mt-10">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 transform transition-transform duration-300 hover:scale-105"
            >
              <Link href="#contact">Get In Touch</Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-10 p-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3 rounded-lg bg-black/20 backdrop-blur-md p-6">
            {stats.map((stat) => {
              const isClickable = !!stat.href;
              const StatContent = (
                 <div
                  className={cn(
                    "flex flex-col items-center justify-center text-primary-foreground",
                    isClickable && "transition-transform duration-300 group-hover:scale-105"
                    )}
                >
                  {stat.icon}
                  <p className="mt-2 text-3xl font-bold">
                     <Counter target={stat.value} postfix={stat.postfix} />
                  </p>
                  <p className="text-sm uppercase tracking-wider text-primary-foreground/80">
                    {stat.label}
                  </p>
                </div>
              );

              if (isClickable) {
                return (
                  <Link 
                    href={stat.href!} 
                    key={stat.label} 
                    className={cn(
                      "group rounded-lg focus:outline-none relative",
                       stat.label === 'Research Papers' && "animate-pulse"
                    )}
                  >
                    {stat.label === 'Research Papers' && (
                        <div className="absolute -inset-1.5 bg-accent/80 rounded-lg blur opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                    )}
                    <div className="relative">
                      {StatContent}
                    </div>
                  </Link>
                )
              }
              
              return <div key={stat.label}>{StatContent}</div>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
