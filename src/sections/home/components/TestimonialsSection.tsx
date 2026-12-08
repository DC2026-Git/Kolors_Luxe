import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, Play } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    location: "California, USA",
    treatment: "Hair Transplant",
    rating: 5,
    text: "I researched clinics in the US for months, but the costs were astronomical. Kolors delivered exceptional results at a fraction of the price. The entire experience was world-class.",
    image: "/media/testimonials/portrait-4.webp",
    hasVideo: false,
  },
  {
    id: 2,
    name: "Priya Sharma",
    location: "London, UK",
    treatment: "Skin Rejuvenation",
    rating: 5,
    text: "The anti-ageing treatment I received at Kolors Chennai was phenomenal. The clinic was immaculate, staff professional, and results visible immediately. Highly recommend!",
    image: "/media/testimonials/portrait-2.webp",
    hasVideo: false,
  },
  {
    id: 3,
    name: "Vikram Patel",
    location: "Dubai, UAE",
    treatment: "Weight Loss Program",
    rating: 5,
    text: "Lost 15 kgs in my 3-week India visit. The personalized program and constant support made it achievable. The team understood my time constraints perfectly.",
    image: "/media/testimonials/portrait-3.webp",
    hasVideo: false,
  },
  {
    id: 4,
    name: "Anita Desai",
    location: "Toronto, Canada",
    treatment: "PRP + Hair Regrowth",
    rating: 5,
    text: "My hair loss was affecting my confidence for years. After PRP treatment at Kolors, I saw visible results in just 2 months. The pre-consultation via video call was so convenient!",
    image: "/media/testimonials/portrait-1.webp",
    hasVideo: false,
  },
];

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  return (
    <section id="testimonials" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
            Success Stories
          </span>
          <h2 className="mobile-heading text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            Hear from Those Who Chose Kolors Luxe
          </h2>
          <p className="text-lg text-muted-foreground">
            Real stories from individuals who experienced transformation through
            advanced hair transplantation, structured weight loss, and skin
            treatments at Kolors Luxe.
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-card relative">
            <Quote className="absolute top-8 left-8 h-12 w-12 text-secondary/20" />

            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Image */}
              <div className="relative flex-shrink-0">
                <img
                  loading="lazy"
                  decoding="async"
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-24 h-24 md:w-32 md:h-32 rounded-2xl object-cover"
                />
                {testimonials[currentIndex].hasVideo && (
                  <button className="absolute inset-0 flex items-center justify-center bg-primary/50 rounded-2xl hover:bg-primary/60 transition-colors">
                    <Play className="h-8 w-8 text-primary-foreground fill-current" />
                  </button>
                )}
              </div>

              {/* Content */}
              <div className="flex-1">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-secondary fill-current"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-6">
                  "{testimonials[currentIndex].text}"
                </blockquote>

                {/* Author */}
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonials[currentIndex].location} •{" "}
                    {testimonials[currentIndex].treatment}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center gap-4 mt-8">
              <button
                aria-label="Previous testimonial"
                onClick={prevTestimonial}
                className="h-12 w-12 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                aria-label="Next testimonial"
                onClick={nextTestimonial}
                className="h-12 w-12 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Thumbnails */}
        <div className="flex justify-center gap-4 flex-wrap">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              onClick={() => setCurrentIndex(index)}
              className={`relative rounded-xl overflow-hidden transition-all duration-300 ${
                index === currentIndex
                  ? "ring-2 ring-secondary ring-offset-2"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <img
                loading="lazy"
                decoding="async"
                src={testimonial.image}
                alt={testimonial.name}
                className="w-16 h-16 object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
