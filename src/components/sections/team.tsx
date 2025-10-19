import Image from 'next/image';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const teamMembers = [
  {
    id: 'team-member-1',
    name: 'Dr. Evelyn Reed',
    role: 'Director & AI Specialist',
    expertise: 'Expert in machine learning and neural networks.',
  },
  {
    id: 'team-member-2',
    name: 'Samuel Chen',
    role: 'Head of Cybersecurity',
    expertise: 'Specializes in threat intelligence and network security.',
  },
  {
    id: 'team-member-3',
    name: 'Dr. Maria Garcia',
    role: 'Lead IIoT Researcher',
    expertise: 'Focused on sensor networks and industrial automation.',
  },
  {
    id: 'team-member-4',
    name: 'Ben Carter',
    role: 'Community & Outreach',
    expertise: 'Manages partnerships and educational programs.',
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary">
            Meet Our Team
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary-foreground/80">
            The driving force behind our innovation and success.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => {
            const image = PlaceHolderImages.find((img) => img.id === member.id);
            return (
              <Card
                key={member.name}
                className="text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              >
                <CardHeader className="items-center">
                  <Avatar className="h-24 w-24 border-4 border-accent">
                    {image && (
                      <AvatarImage
                        src={image.imageUrl}
                        alt={member.name}
                        data-ai-hint={image.imageHint}
                      />
                    )}
                    <AvatarFallback>
                      {member.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                </CardHeader>
                <CardContent>
                  <CardTitle className="font-headline text-xl">
                    {member.name}
                  </CardTitle>
                  <CardDescription className="text-accent font-semibold mt-1">
                    {member.role}
                  </CardDescription>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {member.expertise}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
