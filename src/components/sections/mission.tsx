import { CheckCircle, Eye, Goal, Lightbulb, Users, Award, Shield, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const values = [
    {
      name: 'Innovation',
      icon: <Lightbulb className="h-8 w-8 text-accent" />,
    },
    {
      name: 'Collaboration',
      icon: <Users className="h-8 w-8 text-accent" />,
    },
    {
      name: 'Excellence',
      icon: <Award className="h-8 w-8 text-accent" />,
    },
    {
      name: 'Integrity',
      icon: <Shield className="h-8 w-8 text-accent" />,
    },
    {
      name: 'Education',
      icon: <BookOpen className="h-8 w-8 text-accent" />,
    },
  ];


export default function MissionSection() {

  const missionImage = PlaceHolderImages.find((img) => img.id === 'mission-image');
  const visionImage = PlaceHolderImages.find((img) => img.id === 'vision-image');

  return (
    <section id="mission" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary">
            Our Mission & Vision
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            The principles that guide our every action and decision.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <Card className="group relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-2 min-h-[480px]">
            {missionImage && (
              <Image
                src={missionImage.imageUrl}
                alt={missionImage.description}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                data-ai-hint={missionImage.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/70" />
            <div className="relative flex h-full flex-col justify-end p-8 text-white">
              <div>
                <CardHeader className="flex-row items-center gap-4 space-y-0 p-0">
                  <div className="bg-white/20 p-3 rounded-full">
                    <Goal className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="font-headline text-2xl font-semibold text-white">
                    Our Mission
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-4">
                  <p className="text-white/90 text-base md:text-lg">
                    To be a leading multidisciplinary center that fosters research,
                    innovation, and education in the fields of Industrial IoT, AI,
                    and Cybersecurity. We aim to solve real-world problems, develop
                    cutting-edge technologies, and build a skilled workforce to meet
                    the demands of the digital era.
                  </p>
                </CardContent>
              </div>
            </div>
          </Card>
          <Card className="group relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-2 min-h-[480px]">
            {visionImage && (
              <Image
                src={visionImage.imageUrl}
                alt={visionImage.description}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                data-ai-hint={visionImage.imageHint}
              />
            )}
             <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/70" />
            <div className="relative flex h-full flex-col justify-end p-8 text-white">
              <div>
                <CardHeader className="flex-row items-center gap-4 space-y-0 p-0">
                  <div className="bg-white/20 p-3 rounded-full">
                    <Eye className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="font-headline text-2xl font-semibold text-white">
                    Our Vision
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-4">
                  <p className="text-white/90 text-base md:text-lg">
                    To create a secure and intelligent digital ecosystem for
                    industries and society through collaborative research and
                    development. We envision a future where technology enhances
                    efficiency, security, and quality of life for all.
                  </p>
                </CardContent>
              </div>
            </div>
          </Card>
        </div>
        <div className="mt-24 text-center">
          <h3 className="font-headline text-2xl font-semibold text-primary">
            Our Core Values
          </h3>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground animate-fade-in-up">
            The principles that drive our commitment to excellence and innovation.
          </p>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 md:gap-8">
            {values.map((value) => (
              <div
                key={value.name}
                className="group flex flex-col items-center justify-center text-center gap-4 rounded-lg p-6 transition-all duration-300 hover:bg-card hover:shadow-lg hover:-translate-y-2"
              >
                <div className="p-4 rounded-full bg-accent/10 transition-colors duration-300 group-hover:bg-accent/20">
                    {value.icon}
                </div>
                <h4 className="text-lg font-semibold text-foreground/80 group-hover:text-primary transition-colors duration-300">{value.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
