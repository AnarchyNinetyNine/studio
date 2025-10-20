import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const teamMembers = [
  {
    id: 'team-member-1',
    name: 'Prof. Ibrahim OUAHBI',
    role: 'Machine Learning',
    university: 'Mohamed Premier University',
    imageUrl: 'https://i1.rgstatic.net/ii/profile.image/278473298989057-1443404616076_Q512/Ibrahim-Ouahbi.jpg'
  },
  {
    id: 'team-member-2',
    name: 'Prof. Khalid EL MAKKAOUI',
    role: 'BlockChain & CyberSecurity',
    university: 'Mohamed Premier University',
    imageUrl: 'https://scholar.googleusercontent.com/citations?view_op=view_photo&user=GDSG5OgAAAAJ&citpid=10'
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
          {teamMembers.map((member) => (
            <Card
              key={member.name}
              className="group text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-transparent border-b-4 hover:border-accent"
            >
              <CardHeader className="items-center">
                <Avatar className="h-24 w-24 border-4 border-muted group-hover:border-accent transition-colors duration-300">
                  {member.imageUrl ? (
                    <AvatarImage src={member.imageUrl} alt={member.name} />
                  ) : (
                    <AvatarFallback className="text-3xl bg-background group-hover:bg-accent/10 transition-colors duration-300">
                      {member.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </AvatarFallback>
                  )}
                </Avatar>
              </CardHeader>
              <CardContent>
                <CardTitle className="font-headline text-xl">
                  {member.name}
                </CardTitle>
                <CardDescription className="text-accent font-semibold mt-1">
                  {member.role}
                </CardDescription>
                <CardDescription className="text-muted-foreground mt-1">
                  {member.university}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
