
'use client';

import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { forumPosts } from '@/lib/forum-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { MessageSquare, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import Image from 'next/image';

export default function ForumPage() {

    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('newest');

    const categories = ['All', ...new Set(forumPosts.map(p => p.category))];
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredAndSortedPosts = forumPosts
        .filter(post => 
            (activeCategory === 'All' || post.category === activeCategory) &&
            post.title.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .sort((a, b) => {
            if (sortBy === 'newest') return new Date(b.sortDate).getTime() - new Date(a.sortDate).getTime();
            if (sortBy === 'oldest') return new Date(a.sortDate).getTime() - new Date(b.sortDate).getTime();
            if (sortBy === 'popular') return b.replies.length - a.replies.length;
            return 0;
        });

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <section className="relative py-20 lg:py-24 bg-secondary slanted-bottom">
           <Image
              src="https://itreseller.com.pl/wp-content/uploads/2022/12/Dell-Technologies-Forum.jpg"
              alt="Forum header"
              fill
              className="object-cover"
              data-ai-hint="forum event"
            />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative container mx-auto px-4 md:px-6">
            <div className="text-center text-white pb-16">
              <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl text-white">
                Community Forum
              </h1>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-white/80">
                Explore discussions, ask questions, and share your expertise with the community.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-secondary">
            <div className='container mx-auto px-4 md:px-6'>

                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
                   <div className='flex items-center gap-2 overflow-x-auto pb-2'>
                        {categories.map(category => (
                            <Button
                                key={category}
                                variant={activeCategory === category ? 'default' : 'outline'}
                                onClick={() => setActiveCategory(category)}
                                className='shrink-0'
                            >
                                {category}
                            </Button>
                        ))}
                   </div>
                   <div className="flex gap-4 w-full md:w-auto">
                        <Input 
                            placeholder='Search discussions...'
                            className='w-full md:w-auto'
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <Select value={sortBy} onValueChange={setSortBy}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="newest">Newest</SelectItem>
                                <SelectItem value="oldest">Oldest</SelectItem>
                                <SelectItem value="popular">Most Popular</SelectItem>
                            </SelectContent>
                        </Select>
                   </div>
                </div>

                {/* Posts */}
                <div className="grid gap-6">
                    {filteredAndSortedPosts.map(post => (
                        <Card key={post.slug} className="group transition-all duration-300 hover:shadow-lg hover:border-accent">
                            <CardContent className="p-4 flex flex-col sm:flex-row items-start gap-4">
                                <div className="flex items-center gap-4 w-full sm:w-1/2">
                                     <Avatar className="h-12 w-12 hidden sm:block">
                                        {post.authorImage && <AvatarImage src={post.authorImage} alt={post.author} />}
                                        <AvatarFallback>{post.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <Badge variant="outline" className="mb-2 border-accent text-accent">{post.category}</Badge>
                                        <h3 className="font-headline text-lg font-semibold leading-tight">
                                           <Link href={`/forum/${post.slug}`} className='stretched-link hover:text-primary transition-colors'>
                                            {post.title}
                                           </Link>
                                        </h3>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            By {post.author} on {new Date(post.sortDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between w-full sm:w-1/2 mt-4 sm:mt-0">
                                   <div className='flex items-center gap-6 text-muted-foreground text-sm'>
                                        <div className='text-center'>
                                            <p className='font-bold text-lg text-foreground'>{post.replies.length}</p>
                                            <p>Replies</p>
                                        </div>
                                         <div className='text-center'>
                                            <p className='font-bold text-lg text-foreground'>{post.views}k</p>
                                            <p>Views</p>
                                        </div>
                                   </div>
                                   <div className='hidden md:block text-right'>
                                      <p className='text-sm text-foreground'>Last reply by {post.replies[post.replies.length - 1]?.author || 'N/A'}</p>
                                      <p className='text-xs text-muted-foreground'>{post.replies[post.replies.length - 1]?.date || ''}</p>
                                   </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {filteredAndSortedPosts.length === 0 && (
                    <div className='text-center py-16'>
                        <h3 className='font-headline text-2xl'>No discussions found</h3>
                        <p className='text-muted-foreground mt-2'>Try adjusting your filters or search term.</p>
                    </div>
                )}
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
