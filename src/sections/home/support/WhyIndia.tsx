import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  DollarSign,
  Shield,
  Award,
  Heart,
  Globe,
  Plane,
  ArrowRight,
} from "lucide-react";

const reasons = [
  {
    icon: DollarSign,
    title: "Transparent Quotes",
    description:
      "Request an itemised treatment and travel quote to compare your actual options.",
  },
  {
    icon: Shield,
    title: "No Insurance Required",
    description:
      "Most cosmetic procedures aren't covered by US health insurance. In India, pay out-of-pocket at a fraction of the cost.",
  },
  {
    icon: Award,
    title: "Global-Standard Care",
    description:
      "Check the equipment, treating clinician and facility for the procedure you are considering.",
  },
  {
    icon: Heart,
    title: "Medical Tourism Hub",
    description:
      "Discuss the clinic and procedure relevant to your visit, including aftercare arrangements.",
  },
  {
    icon: Globe,
    title: "Combine with Family Visit",
    description:
      "Transform your regular India trip into a wellness journey. Complete treatments while visiting family and friends.",
  },
  {
    icon: Plane,
    title: "Even with Travel Costs",
    description:
      "Account for treatment, flights, accommodation, follow-ups and any additional costs.",
  },
];

const certifications = [
  "Ask about your treating clinic",
  "Confirm clinician credentials",
  "Review procedure-specific risks",
  "Understand follow-up plans",
];

const WhyIndiaPage = () => {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
              Medical Tourism
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Why Choose India for
              <br />
              <span className="text-secondary">Aesthetic Treatments?</span>
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Join over 2 million people who travel to India annually for
              world-class healthcare at affordable prices.
            </p>
          </div>
        </div>
      </section>

      {/* Reasons Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="bg-card rounded-2xl p-8 shadow-card hover:shadow-elegant transition-all duration-300"
              >
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <reason.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground mb-3">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              What Your Quote Should Include
            </h2>
            <p className="text-lg text-muted-foreground">
              Compare quotes and inclusions for your treatment
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-card rounded-2xl shadow-card overflow-hidden">
            <div className="grid grid-cols-3 gap-4 p-6 bg-primary text-primary-foreground font-semibold">
              <div>Treatment</div>
              <div>Treatment Plan</div>
              <div>Travel & Follow-Up</div>
            </div>
            <div className="divide-y divide-border">
              <div className="grid grid-cols-3 gap-4 p-6">
                <div className="font-medium">Hair Transplant (2000 grafts)</div>
                <div className="text-muted-foreground">Request quote</div>
                <div className="text-secondary font-semibold">
                  Request quote
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 p-6">
                <div className="font-medium">Full Face Laser Resurfacing</div>
                <div className="text-muted-foreground">Request quote</div>
                <div className="text-secondary font-semibold">
                  Request quote
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 p-6">
                <div className="font-medium">CoolSculpting (per area)</div>
                <div className="text-muted-foreground">Request quote</div>
                <div className="text-secondary font-semibold">Request quote</div>
              </div>
              <div className="grid grid-cols-3 gap-4 p-6">
                <div className="font-medium">Botox (full face)</div>
                <div className="text-muted-foreground">Request quote</div>
                <div className="text-secondary font-semibold">Request quote</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Safety & Quality Standards
            </h2>
            <p className="text-lg text-primary-foreground/80">
              Confirm qualifications, facility details and applicable standards for your treating clinic
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {certifications.map((cert) => (
              <div
                key={cert}
                className="bg-primary-foreground/10 rounded-full px-6 py-3 flex items-center gap-2"
              >
                <Shield className="h-5 w-5 text-secondary" />
                <span className="font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
            Ready to Experience the Kolors Difference?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of NRIs who've transformed their lives with
            affordable, premium treatments.
          </p>
          <Button variant="gold" size="xl" asChild>
            <Link to="/book">
              Book Your Consultation
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default WhyIndiaPage;
