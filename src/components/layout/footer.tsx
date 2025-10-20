import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '/#mission', label: 'Our Mission' },
  { href: '/#team', label: 'Our Team' },
  { href: '/conferences', label: 'Events' },
  { href: '/#contact', label: 'Contact' },
];

const socialLinks = [
  {
    href: '#',
    icon: <Facebook className="h-5 w-5" />,
    name: 'Facebook',
  },
  {
    href: '#',
    icon: <Twitter className="h-5 w-5" />,
    name: 'Twitter',
  },
  {
    href: '#',
    icon: <Linkedin className="h-5 w-5" />,
    name: 'LinkedIn',
  },
  {
    href: '#',
    icon: <Youtube className="h-5 w-5" />,
    name: 'YouTube',
  },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="mb-4 inline-block">
              <Image
                src="/MICIAC_2025.png"
                alt="MICIAC Logo"
                width={160}
                height={80}
              />
            </Link>
            <p className="max-w-xs text-sm text-secondary-foreground/80">
              Pioneering the future of technology through innovation, research,
              and collaboration.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-4 font-headline text-lg font-semibold text-primary">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-primary hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 font-headline text-lg font-semibold text-primary">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
                <li>123 Innovation Drive,</li>
                <li>Tech City, 10001</li>
                <li className='pt-2'>
                    <a href="mailto:contact@miciac.com" className="transition-colors hover:text-primary">
                        contact@miciac.com
                    </a>
                </li>
                 <li>
                    <a href="tel:+1234567890" className="transition-colors hover:text-primary">
                        (123) 456-7890
                    </a>
                </li>
            </ul>
          </div>
          
          <div className="lg:col-span-3">
            <h3 className="mb-4 font-headline text-lg font-semibold text-primary">
              Follow Us
            </h3>
            <div className="flex items-center space-x-3">
              {socialLinks.map((link) => (
                <Button key={link.name} variant="outline" size="icon" asChild>
                  <a href={link.href} aria-label={link.name}>
                    {link.icon}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Separator />
      <div className="container mx-auto px-4 md:px-6 py-6">
        <div className="flex flex-col items-center justify-between text-center text-sm text-secondary-foreground/70 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} MICIAC. All Rights Reserved.</p>
          <p className="mt-2 sm:mt-0">
            A Moroccan Innovation Center.
          </p>
        </div>
      </div>
    </footer>
  );
}
