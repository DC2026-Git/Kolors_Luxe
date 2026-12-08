import { Check, Sparkles, Clock, Heart } from "lucide-react";

const benefits = [
  {
    icon: Check,
    title: "Treatment-Specific Outcomes",
    description:
      "Outcomes and maintenance needs differ between hair transplantation and non-surgical therapies. Discuss timelines with your clinician.",
    highlight: "Individual Plans",
  },
  {
    icon: Clock,
    title: "Non-Invasive Options",
    description:
      "With treatments like PRP therapy, recovery and follow-up depend on the procedure recommended for you.",
    highlight: "Recovery Guidance",
  },
  {
    icon: Heart,
    title: "Boosted Confidence",
    description:
      "Explore treatment options for your hair concerns with a plan based on your assessment.",
    highlight: "Personalized Care",
  },
];

const planningPoints = [
  {
    title: "Hair and Scalp Assessment",
    description: "Understand the cause of your hair concerns.",
  },
  {
    title: "Treatment Options",
    description: "Compare suitable surgical and non-surgical approaches.",
  },
  {
    title: "Recovery and Maintenance",
    description: "Discuss timelines, follow-up and ongoing care.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="gradient-subtle sec_padding-top">
      <div className="container px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-wider mb-4">
              <Sparkles className="w-4 h-4" />
              Treatment Benefits
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Benefits of Choosing Kolors for Hair Treatments
            </h2>

            <p className="text-muted-foreground text-lg mb-10">
              Explore the options, expected recovery and follow-up
              requirements with the clinical team.
            </p>

            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className="flex gap-5 group"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <benefit.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-heading font-semibold text-foreground">
                        {benefit.title}
                      </h3>
                      <span className="px-2 py-0.5 text-xs font-medium bg-accent/20 text-accent rounded-full">
                        {benefit.highlight}
                      </span>
                    </div>

                    <p className="text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Original large card layout, with accurate content */}
          <div className="relative">
            <div className="bg-card rounded-3xl p-10 shadow-elevated border border-border/50">
              <div className="text-center mb-10">
                <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
                  Your Hair Care Plan
                </h3>
                <p className="text-muted-foreground">
                  What to discuss during your consultation
                </p>
              </div>

              <div className="space-y-8">
                {planningPoints.map((point, index) => (
                  <div key={point.title}>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="font-bold text-primary">
                          {index + 1}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-semibold text-foreground">
                          {point.title}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {point.description}
                        </p>
                      </div>
                    </div>

                    {index < planningPoints.length - 1 && (
                      <div className="h-px bg-border/60 mt-8" />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-border text-center">
                <p className="text-sm text-muted-foreground">
                  Your clinician will explain which options are appropriate
                  after an individual assessment.
                </p>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-6 py-3 rounded-full shadow-glow font-bold animate-float">
              Personalized Hair Care
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;