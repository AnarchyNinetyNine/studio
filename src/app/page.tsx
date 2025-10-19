import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HomeSection from '@/components/sections/home';
import ActivitiesSection from '@/components/sections/activities';
import ResourcesSection from '@/components/sections/resources';
import MissionSection from '@/components/sections/mission';
import TeamSection from '@/components/sections/team';
import ContactSection from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main>
        <HomeSection />
        <ActivitiesSection />
        <ResourcesSection />
        <MissionSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
