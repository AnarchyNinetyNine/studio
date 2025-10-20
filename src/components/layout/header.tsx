'use client';

import { useState, useEffect, useContext } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { AuthContext } from '@/context/auth-context';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const navLinks = [
  { href: '/#home', label: 'Home' },
  {
    label: 'Our Activities',
    isDropdown: true,
    items: [
      { href: '/conferences', label: 'Events' },
      { href: '/workshops', label: 'Workshops' },
      { href: '/training', label: 'Professional Training' },
      { href: '/forum', label: 'Community Forum' },
    ],
  },
  { href: '/#mission', label: 'Our Mission' },
  { href: '/#team', label: 'Our Team' },
  { href: '/#contact', label: 'Contact Us' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, signOut } = useContext(AuthContext);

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
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>{user.fullName.split(' ').map((n) => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.fullName}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={signOut}>
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button asChild variant="outline">
                <Link href="/sign-in">Sign In</Link>
              </Button>
              <Button asChild>
                <Link href="/sign-up">Sign Up</Link>
              </Button>
            </>
          )}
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
                <div className="mt-auto flex flex-col gap-4">
                  {user ? (
                     <div className='border-t pt-4'>
                       <div className="flex items-center gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarFallback>{user.fullName.split(' ').map((n) => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold">{user.fullName}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                       </div>
                        <Button
                          variant="outline"
                          className='w-full mt-4'
                          onClick={() => {
                            signOut();
                            setMobileMenuOpen(false);
                          }}
                        >
                          Sign Out
                        </Button>
                     </div>
                  ) : (
                    <>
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
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
