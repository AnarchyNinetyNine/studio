'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const navLinks = [
  { href: '/#home', label: 'Home' },
  {
    label: 'Our Activities',
    isDropdown: true,
    items: [
      { href: '/#activities', label: 'Events' },
      { href: '/#forum', label: 'Forum' },
    ],
  },
  { href: '/#mission', label: 'Our Mission' },
  { href: '/#team', label: 'Our Team' },
  { href: '/#contact', label: 'Contact Us' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'bg-background/80 backdrop-blur-sm shadow-md'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link
          href="/#home"
          className="flex items-center gap-2 h-16 py-2"
          onClick={() => setMobileMenuOpen(false)}
        >
          <Image
            src="/MICIAC_2025.png"
            alt="MICIAC Logo"
            width={0}
            height={0}
            sizes="100vw"
            className="h-full w-auto object-contain"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) =>
            link.isDropdown && link.items ? (
              <DropdownMenu key={link.label}>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative font-medium text-foreground/80 transition-colors hover:text-primary group hover:bg-transparent px-0"
                  >
                    {link.label}
                    <ChevronDown className="h-4 w-4 ml-1" />
                    <span className="absolute bottom-0 left-0 h-0.5 w-full scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {link.items.map((item) => (
                    <DropdownMenuItem key={item.href} asChild>
                      <Link href={item.href}>{item.label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={link.href}
                href={link.href!}
                className="relative font-medium text-foreground/80 transition-colors hover:text-primary group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-0.5 w-full scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </Link>
            )
          )}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Button asChild variant="outline">
            <Link href="/sign-in">Sign In</Link>
          </Button>
          <Button asChild>
            <Link href="/sign-up">Sign Up</Link>
          </Button>
        </div>

        <div className="md:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-background">
              <div className="flex h-full flex-col p-6">
                <Link
                  href="/#home"
                  className="mb-8 flex items-center gap-2 h-16"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Image
                    src="/MICIAC_2025.png"
                    alt="MICIAC Logo"
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="h-full w-auto object-contain"
                  />
                </Link>
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) =>
                    link.isDropdown && link.items ? (
                      <Accordion
                        type="single"
                        collapsible
                        className="w-full"
                        key={link.label}
                      >
                        <AccordionItem value="item-1" className="border-b-0">
                          <AccordionTrigger className="text-lg font-medium text-foreground/80 hover:no-underline hover:text-primary py-2">
                            {link.label}
                          </AccordionTrigger>
                          <AccordionContent className="pb-0 pl-4">
                            <nav className="flex flex-col gap-2">
                              {link.items.map((item) => (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  className="text-base font-medium text-foreground/70 transition-colors hover:text-primary"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  {item.label}
                                </Link>
                              ))}
                            </nav>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    ) : (
                      <Link
                        key={link.href}
                        href={link.href!}
                        className="text-lg font-medium text-foreground/80 transition-colors hover:text-primary py-2"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    )
                  )}
                </nav>
                <div className="mt-8 flex flex-col gap-4">
                  <Button
                    asChild
                    variant="outline"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Link href="/sign-in">Sign In</Link>
                  </Button>
                  <Button asChild onClick={() => setMobileMenuOpen(false)}>
                    <Link href="/sign-up">Sign Up</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
