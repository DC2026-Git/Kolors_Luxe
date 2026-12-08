import media from "@/config/media.json";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Plane, Calendar } from "lucide-react";
const heroImage = media["home"].hero;

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <picture className="hero-background-picture">
          <source media="(max-width: 767px)" srcSet={media.home.heroMobile} />
          <img
            width="1600"
            height="900"
            fetchPriority="high"
            decoding="async"
            src={heroImage}
            alt="Luxury Kolors clinic interior"
            className="w-full h-full object-cover"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />

      {/* Content */}
      <div className="relative container mx-auto px-4 lg:px-8 py-32 md:py-40">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <span className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-primary-foreground/90 text-sm font-medium">
              For International and NRI Patients
            </span>
          </div>

          {/* Headline */}
          <h1
            className="banner_title font-serif font-bold text-primary-foreground leading-tight mb-6 animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            Kolors Luxe – Advanced Hair Transplantation,{" "}
            <span className="text-secondary">Non-Invasive</span>
            <br />
            Weight Loss & Skin Treatments in India
          </h1>

          {/* Sub-headline */}
          <p
            className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mb-8 animate-slide-up"
            style={{ animationDelay: "0.4s" }}
          >
            Experience precision-driven hair transplantation, advanced aesthetic
            skin treatments, and doctor-supervised weight loss programs at
            Kolors Luxe India’s trusted destination for safe, affordable and
            result-oriented transformation.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 mb-12 animate-slide-up"
            style={{ animationDelay: "0.6s" }}
          >
            <Button variant="hero" size="xl" asChild>
              <Link to="/book" className="flex items-center gap-2">
                <Plane className="h-5 w-5" />
                Connect with Our Care Team
              </Link>
            </Button>
            {/*<Button variant="heroOutline" size="xl" asChild>
              <Link to="/book" className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                NRI Priority Appointment
              </Link>
            </Button>*/}
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-6 md:gap-12 max-w-lg animate-slide-up"
            style={{ animationDelay: "0.8s" }}
          >
            <div>
              <div className="text-3xl md:text-4xl font-serif font-bold text-secondary">
                20+
              </div>
              <div className="text-sm text-primary-foreground/70">
                Years Experience
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-serif font-bold text-secondary">
                India
              </div>
              <div className="text-sm text-primary-foreground/70">
                Clinic Locations
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-serif font-bold text-secondary">
                Quote
              </div>
              <div className="text-sm text-primary-foreground/70">
                Treatment Quote
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};
