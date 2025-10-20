import { CheckCircle, Eye, Goal, Lightbulb, Users, Award, Shield, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const values = [
    {
      name: 'Innovation',
      icon: <Lightbulb className="h-10 w-10 text-white" />,
    },
    {
      name: 'Collaboration',
      icon: <Users className="h-10 w-10 text-white" />,
    },
    {
      name: 'Excellence',
      icon: <Award className="h-10 w-10 text-white" />,
    },
    {
      name: 'Integrity',
      icon: <Shield className="h-10 w-10 text-white" />,
    },
    {
      name: 'Education',
      icon: <BookOpen className="h-10 w-10 text-white" />,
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
        <div className="mt-24">
          <h3 className="text-center font-headline text-2xl font-semibold text-primary">
            Our Core Values
          </h3>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 md:gap-6">
            {values.map((value) => (
              <div
                key={value.name}
                className="group relative flex flex-col items-center justify-center gap-4 rounded-lg bg-gradient-to-br from-primary/80 to-accent/80 p-6 text-center text-primary-foreground shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105"
              >
                <div className="absolute -top-6 rounded-full bg-background p-4 shadow-md transition-transform duration-300 group-hover:-translate-y-1">
                   {value.icon}
                </div>
                <div className="absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="mt-8">
                  <h4 className="text-lg font-bold">{value.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
