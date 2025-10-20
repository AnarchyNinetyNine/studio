import { CheckCircle, Eye, Goal } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function MissionSection() {
  const values = [
    'Innovation',
    'Collaboration',
    'Excellence',
    'Integrity',
    'Education',
  ];

  return (
    <section id="mission" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary">
            Our Mission & Vision
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            The principles that guide our every action and decision.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <Card className="group transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-transparent border-t-4 hover:border-accent">
            <CardHeader className="flex-row items-center gap-4 space-y-0">
               <div className="bg-accent/10 p-4 rounded-full transition-colors duration-300 group-hover:bg-accent/20">
                <Goal className="h-8 w-8 text-accent" />
              </div>
              <CardTitle className="font-headline text-2xl font-semibold text-primary">
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80 text-base md:text-lg">
                To be a leading multidisciplinary center that fosters research,
                innovation, and education in the fields of Industrial IoT, AI,
                and Cybersecurity. We aim to solve real-world problems, develop
                cutting-edge technologies, and build a skilled workforce to meet
                the demands of the digital era.
              </p>
            </CardContent>
          </Card>
          <Card className="group transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-transparent border-t-4 hover:border-accent">
            <CardHeader className="flex-row items-center gap-4 space-y-0">
               <div className="bg-accent/10 p-4 rounded-full transition-colors duration-300 group-hover:bg-accent/20">
                <Eye className="h-8 w-8 text-accent" />
              </div>
              <CardTitle className="font-headline text-2xl font-semibold text-primary">
                Our Vision
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80 text-base md:text-lg">
                To create a secure and intelligent digital ecosystem for
                industries and society through collaborative research and
                development. We envision a future where technology enhances
                efficiency, security, and quality of life for all.
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="mt-16 text-center">
          <h3 className="font-headline text-2xl font-semibold text-primary">
            Our Core Values
          </h3>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {values.map((value) => (
              <div
                key={value}
                className="flex items-center gap-3 bg-secondary px-4 py-2 rounded-full transition-all duration-300 hover:bg-accent/20 hover:shadow-md"
              >
                <CheckCircle className="h-5 w-5 text-accent" />
                <span className="font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
