'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { submitContactForm, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Mail, Loader2, Send, User, MessageSquare, Phone, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" /> Send Message
        </>
      )}
    </Button>
  );
}

export default function ContactSection() {
  const initialState: FormState = { message: '', errors: {}, success: false };
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      // A full form reset would require more state management, but this clears the success message
    } else if (state.message && state.errors) {
       toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <section id="contact" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary">
            Get In Touch
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary-foreground/80">
            Have a question or a proposal? We'd love to hear from you.
          </p>
        </div>
        <div className="mx-auto max-w-5xl">
           <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2 md:divide-x">
              <div className="p-6 md:p-8 space-y-8">
                  <h3 className="font-headline text-2xl font-semibold text-primary">Contact Information</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-accent/20 p-3 rounded-full">
                        <MapPin className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">Our Office</h4>
                        <p className="text-muted-foreground">123 Innovation Drive, Tech City, 10001</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                       <div className="bg-accent/20 p-3 rounded-full">
                        <Mail className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">Email Us</h4>
                        <p className="text-muted-foreground">contact@miciac.com</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                       <div className="bg-accent/20 p-3 rounded-full">
                        <Phone className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">Call Us</h4>
                        <p className="text-muted-foreground">(123) 456-7890</p>
                      </div>
                    </div>
                  </div>
              </div>
              <div className="p-6 md:p-8">
                <form action={formAction} className="space-y-6">
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your Name"
                      aria-label="Your Name"
                      required
                      className="h-12 text-base pl-10"
                    />
                    {state.errors?.name && (
                      <p className="text-sm text-destructive mt-2">{state.errors.name[0]}</p>
                    )}
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Your Email"
                      aria-label="Your Email"
                      required
                      className="h-12 text-base pl-10"
                    />
                    {state.errors?.email && (
                      <p className="text-sm text-destructive mt-2">{state.errors.email[0]}</p>
                    )}
                  </div>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-4 h-5 w-5 text-muted-foreground" />
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Your Message"
                      aria-label="Your Message"
                      required
                      className="min-h-[150px] text-base pl-10 pt-3"
                    />
                    {state.errors?.message && (
                      <p className="text-sm text-destructive mt-2">{state.errors.message[0]}</p>
                    )}
                  </div>
                  <div className="flex justify-end">
                    <SubmitButton />
                  </div>
                </form>
              </div>
            </div>
           </Card>
        </div>
      </div>
    </section>
  );
}
