
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useContext, useState, FormEvent } from 'react';
import { AuthContext } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { User, Lock } from 'lucide-react';

export default function AdminPortalPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { signInAdmin } = useContext(AuthContext);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (signInAdmin(username, password)) {
      toast({
        title: 'Admin Login Successful',
        description: 'Redirecting to dashboard...',
      });
      router.push('/admin-portal/dashboard');
    } else {
      toast({
        title: 'Login Failed',
        description: 'Invalid username or password.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary p-4">
      <Card className="mx-auto w-full max-w-md shadow-2xl">
        <CardHeader className="space-y-4 text-center">
          <Link href="/" className="inline-block">
            <Image
              src="/MICIAC_2025.png"
              alt="MICIAC Logo"
              width={150}
              height={75}
              className="mx-auto"
            />
          </Link>
          <CardTitle className="font-headline text-3xl">Admin Portal</CardTitle>
          <CardDescription>
            Please enter your administrator credentials to proceed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="h-12 text-base pl-10"
                />
            </div>
             <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 text-base pl-10"
                />
            </div>
            <Button type="submit" className="w-full h-12 text-lg">
              Sign In
            </Button>
          </form>
           <div className="mt-6 text-center text-sm">
            <Link href="/" className="text-muted-foreground hover:text-primary underline">
              Return to Homepage
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
