import { CheckCircle } from 'lucide-react';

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
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary">
            Our Mission & Vision
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            The principles that guide our every action and decision.
          </p>
        </div>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <h3 className="font-headline text-2xl font-semibold text-primary">
              Our Mission
            </h3>
            <p className="text-foreground/80 text-base md:text-lg">
              To be a leading multidisciplinary center that fosters research, innovation, and education in the fields of Industrial IoT, AI, and Cybersecurity. We aim to solve real-world problems, develop cutting-edge technologies, and build a skilled workforce to meet the demands of the digital era.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="font-headline text-2xl font-semibold text-primary">
              Our Vision
            </h3>
            <p className="text-foreground/80 text-base md:text-lg">
              To create a secure and intelligent digital ecosystem for industries and society through collaborative research and development. We envision a future where technology enhances efficiency, security, and quality of life for all.
            </p>
          </div>
        </div>
        <div className="mt-16">
          <h3 className="font-headline text-2xl font-semibold text-primary text-center">
            Our Core Values
          </h3>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value) => (
              <div key={value} className="flex items-center gap-3">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0" />
                <span className="font-medium text-lg">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
