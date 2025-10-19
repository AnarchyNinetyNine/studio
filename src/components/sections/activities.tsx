import Image from 'next/image';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const activities = [
  {
    id: 'activity-workshop',
    title: 'Interactive Workshops',
    description:
      'Hands-on workshops designed to provide practical skills in AI, IoT, and cybersecurity from industry experts.',
  },
  {
    id: 'activity-conference',
    title: 'Annual Tech Conferences',
    description:
      'Bringing together global leaders and innovators to discuss the latest trends and challenges in technology.',
  },
  {
    id: 'activity-training',
    title: 'Professional Training Programs',
    description:
      'Comprehensive training and certification programs to upskill professionals for the jobs of the future.',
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
              <Card
                key={activity.title}
                className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              >
                {image && (
                  <div className="aspect-w-16 aspect-h-9">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={600}
                      height={400}
                      className="object-cover w-full h-full"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline text-xl">
                    {activity.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{activity.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
