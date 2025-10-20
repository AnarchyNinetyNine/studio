import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HomeSection from '@/components/sections/home';
import ActivitiesSection from '@/components/sections/activities';
import MissionSection from '@/components/sections/mission';
import TeamSection from '@/components/sections/team';
import ContactSection from '@/components/sections/contact';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Eye, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const forumPosts = [
  {
    title: 'The Future of AI in Cybersecurity: Predictions for 2025',
    author: 'Prof. Khalid EL MAKKAOUI',
    authorImage: 'https://scholar.googleusercontent.com/citations?view_op=view_photo&user=GDSG5OgAAAAJ&citpid=10',
    category: 'Cybersecurity',
    replies: 12,
    views: 1.2,
    date: '3 days ago',
  },
  {
    title: 'Getting Started with Machine Learning: A Beginner\'s Guide',
    author: 'Prof. Ibrahim OUAHBI',
    authorImage: 'https://i1.rgstatic.net/ii/profile.image/278473298989057-1443404616076_Q512/Ibrahim-Ouahbi.jpg',
    category: 'Machine Learning',
    replies: 8,
    views: 2.5,
    date: '5 days ago',
  },
  {
    title: 'Blockchain Beyond Cryptocurrency: Real-World Applications',
    author: 'Jane Doe',
    category: 'Blockchain',
    replies: 23,
    views: 4.8,
    date: '1 week ago',
  },
];


function ForumSection() {
  return (
    <section id="forum" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary">
            Join the Conversation
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary-foreground/80">
            Connect with peers, share your knowledge, and explore the latest trends in technology.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {forumPosts.map((post) => (
            <Card key={post.title} className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <CardHeader>
                <Badge variant="secondary" className="w-fit">{post.category}</Badge>
                <CardTitle className="font-headline text-xl mt-2 leading-snug">
                  <Link href="#" className="hover:text-primary transition-colors">
                    {post.title}
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                 <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Avatar className="h-8 w-8">
                    {post.authorImage && <AvatarImage src={post.authorImage} alt={post.author} />}
                    <AvatarFallback>{post.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <span>{post.author}</span>
                  <span className="text-xs">•</span>
                  <span>{post.date}</span>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between text-sm text-muted-foreground border-t pt-4">
                <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5">
                      <MessageSquare className="h-4 w-4" /> {post.replies}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Eye className="h-4 w-4" /> {post.views}k
                    </span>
                </div>
                <Link href="#" className="flex items-center gap-1 text-primary hover:underline">
                  Read More <ArrowRight className="h-4 w-4" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
         <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/forum">
              View All Discussions <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}


export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main>
        <HomeSection />
        <ActivitiesSection />
        <Separator/>
        <ForumSection />
        <MissionSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
