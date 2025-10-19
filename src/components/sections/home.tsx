import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HomeSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <section
      id="home"
      className="relative flex h-screen min-h-[600px] w-full items-center justify-center"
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
      </div>
    </section>
  );
}
