import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Video, MessageSquare, Calendar, FileText } from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "Online Specialist Consultation",
    description:
      "Connect with our clinical team before you travel. We evaluate your medical history, treatment goals, and suitability for hair transplant, skin procedures or weight loss programs.",
  },
  {
    icon: Calendar,
    title: "Confirmed Appointment Scheduling",
    description:
      "Ask about appointment availability before arranging travel.",
  },
  {
    icon: Video,
    title: "Virtual Medical Assessment",
    description:
      "Discuss which records your treating clinic requires and how to share them securely.",
  },
  {
    icon: FileText,
    title: "Post-Treatment Global Follow-Up",
    description:
      "Receive digital reports, recovery guidance and long-term monitoring even after returning to your home country.",
  },
];

const packages = [
  {
    duration: "1 Day",
    ideal: "Express Aesthetic Visit",
    isNew: true,
    treatments: (
      <>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Skin rejuvenation procedures</li>
          <li>Hair transplant consultation</li>
          <li>Weight loss assessment</li>
        </ul>
      </>
    ),
  },

  {
    duration: "7 Days",
    ideal: "Focused Treatment Program",
    isNew: true,
    treatments: (
      <>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Targeted hair or skin treatment</li>
          <li>Laser procedures</li>
          <li>Starter weight loss plan</li>
        </ul>
      </>
    ),
  },

  {
    duration: "14 Days",
    ideal: "Transformation Plan",
    isPopular: true,
    treatments: (
      <>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>FUE Hair Transplant</li>
          <li>Advanced skin package</li>
          <li>Recovery monitoring</li>
        </ul>
      </>
    ),
  },

  {
    duration: "30 Days",
    ideal: "Comprehensive Wellness Program",
    treatments: (
      <>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Medical weight loss program</li>
          <li>Multi-session treatments</li>
          <li>Integrated hair & skin care</li>
        </ul>
      </>
    ),
  },
];

export const TravelFriendlySection = () => {
  return (
    <section
      id="travel-plans"
      className="py-24 bg-primary text-primary-foreground overflow-hidden"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
              DESIGNED FOR GLOBAL VISITORS
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6">
              International Treatment Plans in India
              <br />
              <span className="text-secondary">
                Structured for Your Travel Schedule
              </span>
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-10">
              Kolors Luxe offers time-optimized treatment programs for
              international patients visiting India for hair transplantation,
              advanced skin treatments, and medical weight loss.
            </p>

            <p className="text-lg text-primary-foreground/80 mb-10">
              Whether you are traveling for a short visit or planning an
              extended stay, our clinical team structures your procedures for
              maximum results within your available time frame.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-primary-foreground/70">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="hero" size="xl" asChild>
              <Link to="/nri-packages">Explore NRI Packages</Link>
            </Button>
          </div>

          {/* Package Cards */}
          <div className="space-y-6">
            {packages.map((pkg) => (
              <div
                key={pkg.duration}
                className={`relative bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-2xl p-6 hover:bg-primary-foreground/10 transition-all duration-300 ${
                  pkg.isPopular ? "ring-2 ring-secondary" : ""
                } ${pkg.isNew ? "ring-2 ring-gold" : ""}`}
              >
                {pkg.isPopular && (
                  <span className="absolute -top-3 left-6 bg-secondary text-secondary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
                {pkg.isNew && (
                  <span className="absolute -top-3 left-6 bg-gold text-gold-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    New
                  </span>
                )}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-primary-foreground mb-1">
                      {pkg.duration}
                    </h3>
                    <p className="text-secondary font-medium text-sm mb-2">
                      {pkg.ideal}
                    </p>
                    <p className="text-primary-foreground/70 text-sm">
                      {pkg.treatments}
                    </p>
                  </div>
                  <Button variant="heroOutline" size="sm" asChild>
                    <Link to="/book">Book Now</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
