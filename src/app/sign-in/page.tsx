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

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn, signInWithGoogle } = useContext(AuthContext);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    try {
      const success = signIn(email, password);
      if (success) {
        toast({
          title: 'Signed in successfully!',
          description: 'Welcome back.',
        });
        router.push('/');
      } else {
        toast({
          title: 'Sign in failed.',
          description: 'Invalid email or password.',
          variant: 'destructive',
        });
      }
    } catch(error) {
       toast({
          title: 'Sign in error.',
          description: 'An unexpected error occurred.',
          variant: 'destructive',
        });
        console.error(error);
    }
  };

  const handleGoogleSignIn = () => {
    try {
      const success = signInWithGoogle();
      if(success) {
        toast({
          title: 'Signed in successfully!',
          description: 'Welcome back.',
        });
        router.push('/');
      } else {
        toast({
          title: 'Sign in failed.',
          description: 'Could not sign in with Google.',
          variant: 'destructive',
        });
      }
    } catch(error) {
        toast({
          title: 'Sign in error.',
          description: 'An unexpected error occurred.',
          variant: 'destructive',
        });
        console.error(error);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary p-4">
      <Card className="mx-auto w-full max-w-sm">
        <CardHeader className="space-y-4 text-center">
          <Link href="/" className="inline-block">
            <Image
              src="/MICIAC_2025.png"
              alt="MICIAC Logo"
              width={120}
              height={60}
              className="mx-auto"
            />
          </Link>
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>
            Enter your email below to sign in to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link
                    href="/forgot-password"
                    className="ml-auto inline-block text-sm underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full">
                Sign In
              </Button>
              <Button variant="outline" className="w-full" type="button" onClick={handleGoogleSignIn}>
                Sign in with Google
              </Button>
            </div>
          </form>
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{' '}
            <Link href="/sign-up" className="underline">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
