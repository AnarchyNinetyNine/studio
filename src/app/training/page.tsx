import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

export default function TrainingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <section className="py-20 lg:py-32 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center">
              <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl text-primary">
                Professional Training Programs
              </h1>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary-foreground/80">
                Advance your career with our specialized training and certification programs.
              </p>
            </div>
            <div className="mt-16 text-center">
              <p className="text-lg text-muted-foreground">
                Details about our training programs will be available here shortly.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
