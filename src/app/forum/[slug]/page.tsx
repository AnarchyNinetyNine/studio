
'use client';

import { useState, useContext, FormEvent } from 'react';
import { useParams, notFound } from 'next/navigation';
import { forumPosts as initialForumPosts, ForumPost, Reply } from '@/lib/forum-data';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AuthContext } from '@/context/auth-context';
import { MessageSquare, Eye, Calendar, User, Send, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

export default function ForumPostPage() {
  const { slug } = useParams();
  const [forumPosts, setForumPosts] = useState(initialForumPosts);
  const [newReply, setNewReply] = useState('');

  const { user } = useContext(AuthContext);
  const { toast } = useToast();
  
  const post = forumPosts.find((p) => p.slug === slug);

  const handleReplySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newReply.trim()) return;
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "You must be signed in to post a reply.",
        variant: "destructive",
      });
      return;
    }

    const reply: Reply = {
      id: Date.now(),
      author: user.fullName,
      authorImage: '', // In a real app, this would come from the user profile
      date: 'Just now',
      content: newReply,
    };
    
    const updatedPosts = forumPosts.map(p => 
      p.slug === slug ? { ...p, replies: [...p.replies, reply] } : p
    );
    setForumPosts(updatedPosts); // This would be an API call in a real app
    setNewReply('');

    toast({
      title: "Reply Posted!",
      description: "Your reply has been added to the discussion.",
    });
  };

  if (!post) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow py-12 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <Link href="/forum" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
              <ChevronLeft className="h-4 w-4" />
              Back to Discussions
            </Link>
            
            <Card>
              <CardHeader>
                <Badge variant="outline" className="border-accent text-accent w-fit mb-4">{post.category}</Badge>
                <CardTitle className="font-headline text-3xl md:text-4xl text-primary">{post.title}</CardTitle>
                <CardDescription className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground pt-2">
                  <span className="flex items-center gap-2"><User className="h-4 w-4" /> {post.author}</span>
                  <span className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {post.date}</span>
                  <span className="flex items-center gap-2"><Eye className="h-4 w-4" /> {post.views}k Views</span>
                  <span className="flex items-center gap-2"><MessageSquare className="h-4 w-4" /> {post.replies.length} Replies</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="prose prose-lg max-w-none text-foreground/90 mt-4 border-t pt-6">
                <p>{post.content || "No detailed content available for this post."}</p>
              </CardContent>
            </Card>

            <div id="replies" className="mt-12">
              <h2 className="font-headline text-2xl font-bold mb-6 text-primary">{post.replies.length} Replies</h2>
              <div className="space-y-6">
                {post.replies.map(reply => (
                  <div key={reply.id} className="flex items-start gap-4">
                    <Avatar>
                      {reply.authorImage && <AvatarImage src={reply.authorImage} />}
                      <AvatarFallback>{reply.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 bg-secondary rounded-lg p-4">
                      <div className="flex justify-between items-center">
                        <p className="font-semibold text-foreground">{reply.author}</p>
                        <p className="text-xs text-muted-foreground">{reply.date}</p>
                      </div>
                      <p className="mt-2 text-foreground/80">{reply.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div id="reply-form" className="mt-12">
               <Card>
                 <CardHeader>
                   <CardTitle className='font-headline text-2xl'>Join the Discussion</CardTitle>
                   <CardDescription>
                     {user ? `You are posting as ${user.fullName}.` : 'Please sign in to post a reply.'}
                   </CardDescription>
                 </CardHeader>
                  <CardContent>
                    <form onSubmit={handleReplySubmit}>
                      <Textarea
                        placeholder={user ? "Write your reply here..." : "Sign in to join the discussion."}
                        value={newReply}
                        onChange={(e) => setNewReply(e.target.value)}
                        className="min-h-[120px]"
                        disabled={!user}
                      />
                      <div className="flex justify-end mt-4">
                        <Button type="submit" disabled={!user || !newReply.trim()}>
                          <Send className="mr-2" /> Post Reply
                        </Button>
                      </div>
                    </form>
                  </CardContent>
               </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
