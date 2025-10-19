import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Award, Book, Users } from 'lucide-react';

const stats = [
  {
    icon: <Award className="h-8 w-8" />,
    value: '10+',
    label: 'Years of Innovation',
  },
  {
    icon: <Book className="h-8 w-8" />,
    value: '50+',
    label: 'Research Papers',
  },
  {
    icon: <Users className="h-8 w-8" />,
    value: '1000+',
    label: 'Professionals Trained',
  },
];

export default function HomeSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <section
      id="home"
      className="relative flex h-screen min-h-[700px] w-full items-center justify-center"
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
      <div className="absolute inset-0 bg-primary/70" />
      <div className="relative z-10 container mx-auto flex flex-col items-center text-center text-primary-foreground px-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          MCIITAIC
        </h1>
        <p className="mt-4 max-w-2xl text-lg sm:text-xl md:text-2xl font-body">
          Multidisciplinary Centre for IIoT, AI and Cybersecurity
        </p>
        <p className="mt-6 max-w-3xl text-base sm:text-lg text-primary-foreground/80">
          Pioneering the future of technology through innovation, research, and collaboration in Industrial IoT, Artificial Intelligence, and Cybersecurity.
        </p>
        <div className="mt-8">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="#contact">Get In Touch</Link>
          </Button>
        </div>

        <div className="mt-16 w-full max-w-4xl rounded-lg bg-black/20 p-6 backdrop-blur-sm">
          <div className="grid grid-cols-1 gap-6 text-center sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                {stat.icon}
                <p className="mt-2 text-3xl font-bold">{stat.value}</p>
                <p className="text-sm uppercase tracking-wider text-primary-foreground/80">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
