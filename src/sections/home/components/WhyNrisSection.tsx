import {
  Award,
  Clock,
  Sparkles,
  DollarSign,
  Globe,
  Shield,
} from "lucide-react";

const reasons = [
  {
    icon: Globe,
    title: "Global-Standard Technology",
    description:
      "Ask which technology is available and appropriate at your treating facility.",
  },
  {
    icon: Award,
    title: "20+ Years of Excellence",
    description:
      "Discuss the relevant service experience and treating team before your appointment.",
  },
  {
    icon: Sparkles,
    title: "Modernized Luxury Clinics",
    description:
      "5-star service standards with completely renovated, world-class facilities.",
  },
  {
    icon: Shield,
    title: "Certified Specialists",
    description:
      "Request the credentials and registration details of your treating clinician.",
  },
  {
    icon: DollarSign,
    title: "Individual Quotes",
    description:
      "Request an itemised quote and compare its exact inclusions before booking.",
  },
  {
    icon: Clock,
    title: "Short-Visit Friendly",
    description:
      "Efficient treatment plans designed for NRIs with limited time in India.",
  },
];

export const WhyNrisSection = () => {
  return (
    <section className="py-24 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
            The Kolors Difference
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            Why NRIs Choose Kolors
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of NRIs who trust Kolors for their aesthetic and
            wellness needs during their India visits.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group bg-card rounded-2xl p-8 shadow-card hover:shadow-elegant transition-all duration-500 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:scale-110 transition-all duration-300">
                <reason.icon className="h-7 w-7 text-primary group-hover:text-secondary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                {reason.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
