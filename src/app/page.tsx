import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HomeSection from '@/components/sections/home';
import ActivitiesSection from '@/components/sections/activities';
import MissionSection from '@/components/sections/mission';
import TeamSection from '@/components/sections/team';
import ContactSection from '@/components/sections/contact';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
    authorImage: 'https://picsum.photos/seed/janedoe/40/40',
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
        <div className="relative mt-12">
           <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
           {forumPosts.map((post, index) => (
             <div key={post.title} className="relative mb-8">
               <div className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                 <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                    <Card className="group transition-all duration-300 hover:shadow-xl hover:border-accent">
                      <CardHeader>
                        <div className="flex justify-between items-center">
                            <Badge variant="outline" className="border-accent text-accent">{post.category}</Badge>
                            <span className="text-xs text-muted-foreground">{post.date}</span>
                        </div>
                        <CardTitle className="font-headline text-xl mt-2 leading-snug">
                          <Link href="#" className="hover:text-primary transition-colors stretched-link">
                            {post.title}
                          </Link>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                         <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <Avatar className="h-8 w-8">
                            {post.authorImage && <AvatarImage src={post.authorImage} alt={post.author} />}
                            <AvatarFallback>{post.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <span>{post.author}</span>
                        </div>
                      </CardContent>
                       <CardContent className="flex justify-start text-sm text-muted-foreground pt-4 border-t">
                        <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1.5">
                              <MessageSquare className="h-4 w-4" /> {post.replies}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Eye className="h-4 w-4" /> {post.views}k
                            </span>
                        </div>
                      </CardContent>
                    </Card>
                 </div>
               </div>
               <div className="absolute left-1/2 top-1/2 h-4 w-4 rounded-full bg-accent border-4 border-secondary -translate-x-1/2 -translate-y-1/2"></div>
             </div>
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
