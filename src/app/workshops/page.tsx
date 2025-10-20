import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

export default function WorkshopsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <section className="py-20 lg:py-32 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center">
              <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl text-primary">
                Interactive Workshops
              </h1>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary-foreground/80">
                Engage in hands-on learning experiences with industry experts.
              </p>
            </div>
            <div className="mt-16 text-center">
              <p className="text-lg text-muted-foreground">
                Content for this page is coming soon. Stay tuned for exciting workshop announcements!
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
