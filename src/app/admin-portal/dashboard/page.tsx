
'use client';

import { useContext, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AuthContext } from '@/context/auth-context';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Paintbrush, Palette, Type, LayoutTemplate } from 'lucide-react';

const customizationOptions = [
    {
        icon: <Palette className="w-8 h-8 text-accent" />,
        title: "Theme Colors",
        description: "Modify primary, secondary, and accent colors.",
    },
    {
        icon: <Type className="w-8 h-8 text-accent" />,
        title: "Typography",
        description: "Change fonts for headings and body text.",
    },
    {
        icon: <LayoutTemplate className="w-8 h-8 text-accent" />,
        title: "Homepage Layout",
        description: "Reorder or toggle sections on the homepage.",
    },
     {
        icon: <Paintbrush className="w-8 h-8 text-accent" />,
        title: "Component Styles",
        description: "Adjust button styles, card radius, and more.",
    },
]

export default function AdminDashboardPage() {
  const { adminUser, user } = useContext(AuthContext);
  const router = useRouter();

  useEffect(() => {
    // A simple protection mechanism
    if (!adminUser && !user) {
      router.push('/admin-portal');
    }
  }, [adminUser, user, router]);

  if (!adminUser && !user) {
    return (
         <div className="flex min-h-screen items-center justify-center bg-background">
            <p>Redirecting to login...</p>
        </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-secondary">
      <Header />
      <main className="flex-grow py-12 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <Card className='shadow-lg'>
                <CardHeader>
                    <CardTitle className='font-headline text-3xl md:text-4xl text-primary'>
                        Administrator Dashboard
                    </CardTitle>
                    <CardDescription className='text-lg'>
                        Welcome, {adminUser?.username || user?.fullName}. Manage your website settings below.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className='border-t pt-8'>
                        <h3 className="font-headline text-2xl font-semibold mb-6 text-foreground/90">Website Customization</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {customizationOptions.map(opt => (
                                <Card key={opt.title} className="group transition-all duration-300 hover:shadow-lg hover:border-accent">
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        {opt.icon}
                                        <div>
                                            <CardTitle className="font-headline text-xl text-primary">{opt.title}</CardTitle>
                                            <CardDescription className="mt-1">{opt.description}</CardDescription>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <Button variant="outline" className="w-full">
                                            Manage {opt.title}
                                        </Button>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

