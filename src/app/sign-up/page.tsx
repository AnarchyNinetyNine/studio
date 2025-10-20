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

export default function SignUpPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signUp, signInWithGoogle } = useContext(AuthContext);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    try {
      const success = signUp(fullName, email, password);
      if (success) {
        toast({
          title: 'Account created!',
          description: "You've been successfully signed up.",
        });
        router.push('/');
      } else {
        toast({
          title: 'Sign up failed.',
          description: 'An account with this email may already exist.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Sign up error.',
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
          description: 'Welcome.',
        });
        router.push('/');
      } else {
        toast({
          title: 'Sign in failed.',
          description: 'Could not sign up with Google.',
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
          <CardTitle className="text-2xl">Create an Account</CardTitle>
          <CardDescription>
            Enter your information to create a new account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="full-name">Full Name</Label>
                <Input
                  id="full-name"
                  placeholder="John Doe"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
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
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full">
                Create Account
              </Button>
              <Button variant="outline" className="w-full" type="button" onClick={handleGoogleSignIn}>
                Sign up with Google
              </Button>
            </div>
          </form>
          <div className="mt-4 text-center text-sm">
            Already have an account?{' '}
            <Link href="/sign-in" className="underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
