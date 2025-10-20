import Image from 'next/image';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Presentation, Users, GraduationCap } from 'lucide-react';
import { ReactElement } from 'react';
import Link from 'next/link';

type Activity = {
  id: string;
  title: string;
  description: string;
  icon: ReactElement;
  href: string;
};

const activities: Activity[] = [
  {
    id: 'activity-workshop',
    title: 'Interactive Workshops',
    description:
      'Hands-on workshops designed to provide practical skills in AI, IoT, and cybersecurity from industry experts.',
    icon: <Users className="h-8 w-8 text-white" />,
    href: '/workshops',
  },
  {
    id: 'activity-conference',
    title: 'Annual Tech Conferences',
    description:
      'Bringing together global leaders and innovators to discuss the latest trends and challenges in technology.',
    icon: <Presentation className="h-8 w-8 text-white" />,
    href: '/conferences',
  },
  {
    id: 'activity-training',
    title: 'Professional Training Programs',
    description:
      'Comprehensive training and certification programs to upskill professionals for the jobs of the future.',
    icon: <GraduationCap className="h-8 w-8 text-white" />,
    href: '/training',
  },
];

export default function ActivitiesSection() {
  return (
    <section id="activities" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary">
            Our Activities
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            We are dedicated to fostering innovation and knowledge sharing through a variety of engaging events.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {activities.map((activity) => {
            const image = PlaceHolderImages.find((img) => img.id === activity.id);
            return (
              <Link href={activity.href} key={activity.id} className="flex">
                <div className="group relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-[0_0_15px_2px_#9ca3af] w-full">
                  {image && (
                    <Image
                        src={image.imageUrl}
                        alt={image.description}
                        width={600}
                        height={350}
                        className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-110"
                        data-ai-hint={image.imageHint}
                      />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                    <div className="transition-transform duration-300 ease-in-out group-hover:-translate-y-4">
                      {activity.icon}
                      <h3 className="font-headline text-2xl font-bold mt-4">{activity.title}</h3>
                      <p className="text-base text-white/80 mt-2 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-screen transition-all duration-300 ease-in-out">
                        {activity.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
