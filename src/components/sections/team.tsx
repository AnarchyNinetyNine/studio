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
    name: 'Ibrahim OUAHBI',
    role: 'Director & IIoT Specialist',
    expertise: 'Expert in Industrial IoT and embedded systems.',
  },
  {
    id: 'team-member-2',
    name: 'Khalid EL MAKKAOUI',
    role: 'Head of AI & Cybersecurity',
    expertise: 'Specializes in Artificial Intelligence and network security.',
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
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2 justify-center max-w-4xl mx-auto">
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
