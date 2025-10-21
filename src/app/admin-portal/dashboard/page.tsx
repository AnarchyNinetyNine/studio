
'use client';

import { useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthContext } from '@/context/auth-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Paintbrush, Palette, Type, LayoutTemplate } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

type CustomizationOption = {
    icon: React.ReactNode;
    title: string;
    description: string;
    action?: () => void;
};

export default function AdminDashboardPage() {
  const { adminUser, user, signOutAdmin } = useContext(AuthContext);
  const router = useRouter();
  const { toast } = useToast();
  const [isThemeModalOpen, setThemeModalOpen] = useState(false);

  const [primaryColor, setPrimaryColor] = useState('217 89% 35%');
  const [backgroundColor, setBackgroundColor] = useState('206 90% 94%');
  const [accentColor, setAccentColor] = useState('174 62% 37%');


  const handleThemeSave = () => {
    document.documentElement.style.setProperty('--primary', primaryColor);
    document.documentElement.style.setProperty('--background', backgroundColor);
    document.documentElement.style.setProperty('--accent', accentColor);
    toast({
        title: "Theme Updated!",
        description: "Your new color scheme has been applied."
    });
    setThemeModalOpen(false);
  }

  useEffect(() => {
    // A simple protection mechanism
    if (!adminUser && !user) {
      router.push('/admin-portal');
    }
  }, [adminUser, user, router]);

  const customizationOptions: CustomizationOption[] = [
    {
        icon: <Palette className="w-8 h-8 text-accent" />,
        title: "Theme Colors",
        description: "Modify primary, secondary, and accent colors.",
        action: () => setThemeModalOpen(true),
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
  ];

  if (!adminUser && !user) {
    return (
         <div className="flex min-h-screen items-center justify-center bg-background">
            <p>Redirecting to login...</p>
        </div>
    );
  }

  return (
    <>
      <div className="flex min-h-screen flex-col bg-secondary">
        <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                <Link href="/" className="font-bold text-lg text-primary">MICIAC</Link>
                <Button onClick={signOutAdmin} variant="ghost">Sign Out</Button>
            </div>
        </header>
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
                                          <Button variant="outline" className="w-full" onClick={opt.action} disabled={!opt.action}>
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
      </div>

      <Dialog open={isThemeModalOpen} onOpenChange={setThemeModalOpen}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Customize Theme Colors</DialogTitle>
                <DialogDescription>
                    Enter HSL values (e.g., 217 89% 35%) for each color. Changes are applied live.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="primary-color" className="text-right">
                        Primary
                    </Label>
                    <Input id="primary-color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="background-color" className="text-right">
                        Background
                    </Label>
                    <Input id="background-color" value={backgroundColor} onChange={(e) => setBackgroundColor(e.target.value)} className="col-span-3" />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="accent-color" className="text-right">
                        Accent
                    </Label>
                    <Input id="accent-color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} className="col-span-3" />
                </div>
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={() => setThemeModalOpen(false)}>Cancel</Button>
                <Button onClick={handleThemeSave}>Save changes</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
