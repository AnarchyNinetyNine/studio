import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HomeSection from '@/components/sections/home';
import ActivitiesSection from '@/components/sections/activities';
import MissionSection from '@/components/sections/mission';
import TeamSection from '@/components/sections/team';
import ContactSection from '@/components/sections/contact';
import { Separator } from '@/components/ui/separator';

function ForumSection() {
  return (
    <section id="forum" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary">
            Forum
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary-foreground/80">
            Join the conversation and connect with peers.
          </p>
        </div>
      </div>
    </section>
  )
}


export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main>
        <HomeSection />
        <ActivitiesSection />
        <Separator/>
        <ForumSection />
        <MissionSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
