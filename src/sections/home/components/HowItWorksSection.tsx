import { ArrowRight } from "lucide-react";
const weightImage = "/media/home/service-weight.webp";
const skinImage = "/media/home/service-skin.webp";
const hairImage = "/media/home/service-hair.webp";

const treatmentAreas = [
  {
    title: "Weight Loss",
    description: (
      <>
        <h3 className="font-semibold text-lg">
          Medical Weight Loss & Body Transformation in India
        </h3>

        <p className="mt-3">
          Our doctor-supervised medical weight loss programs are designed to
          correct metabolism, reduce stubborn fat, and achieve sustainable body
          transformation.
        </p>

        <p className="mt-3">
          Using advanced diagnostic tools, Body Composition Analysis (BCA), and
          clinically approved fat-reduction technologies, we deliver measurable
          results under strict medical supervision.
        </p>

        <p className="mt-3 font-medium">
          Ideal for international visitors looking for:
        </p>

        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Medical Weight Loss Programs in India</li>
          <li>Fat Reduction Treatments</li>
          <li>Metabolic Reset Programs</li>
          <li>Safe, Non-Surgical Body Contouring</li>
        </ul>

        <p className="mt-3">
          Results are structured, monitored, and personalized — not crash
          dieting or temporary fixes.
        </p>
      </>
    ),
    href: "/kolors-body-glow/",
    image: weightImage,
  },

  {
    title: "Skin",
    description: (
      <>
        <h3 className="font-semibold text-lg">
          Advanced Skin Treatments & Aesthetic Dermatology
        </h3>

        <p className="mt-3">
          Kolors Luxe offers comprehensive dermatology and aesthetic skin
          solutions performed by the treating clinical team.
        </p>

        <p className="mt-3">Our treatments include:</p>

        <p className="mt-3 font-medium">
          Ideal for international visitors looking for:
        </p>

        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Acne & Scar Treatment</li>
          <li>Next Generation Anti-ageing Injectables</li>
          <li>Anti-Aging & Wrinkle Reduction</li>
          <li>Laser Skin Rejuvenation</li>
          <li> Pigmentation Correction</li>
          <li>Medical-Grade Chemical Peels</li>
        </ul>

        <p className="mt-3">
          Each procedure is designed to restore skin health, improve texture,
          and deliver visible improvement within structured timelines ideal for
          international patients planning short or extended stays in India.
        </p>
      </>
    ),
    href: "/kolors-glow-hub/",
    image: skinImage,
  },
  {
    title: "Hair",

    description: (
      <>
        <h3 className="font-semibold text-lg">
          Hair Transplantation & Hair Restoration in India
        </h3>

        <p className="mt-3">
          We specialize in advanced hair transplantation techniques, including
          FUE hair transplant procedures and non-surgical regrowth therapies.
        </p>

        <p className="mt-3">Our hair solutions include:</p>

        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li> FUE Hair Transplant</li>
          <li>Hairline Design & Correction</li>
          <li>PRP Therapy</li>
          <li>Hair Thinning & Baldness Treatment</li>
        </ul>

        <p className="mt-3">
          All procedures are conducted in licensed clinical environments with
          experienced hair transplant surgeons following global safety
          protocols.
        </p>

        <p className="mt-3">
          Kolors Luxe is a preferred choice for international patients seeking
          affordable, high-quality hair transplant in India.
        </p>
      </>
    ),
    href: "/kolors-hair-care/",
    image: hairImage,
  },
];

export const HowItWorksSection = () => {
  return (
    <section id="treatment-programs" className="py-24 bg-muted/50">
      <div className="container mx-auto px-6 lg:px-6">
        {/* Section Header */}
        <div className="text-center max-w-6xl mx-auto mb-12">
          <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
            UNDERSTANDING OUR TREATMENT PROCESS
          </span>
          <h2 className="mobile-heading text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            How Kolors Luxe Delivers Results for International Patients in India
          </h2>
          <p className="text-lg text-muted-foreground">
            Kolors Luxe provides structured, doctor-led treatment programs
            designed around your medical profile and travel schedule. Whether
            you are visiting India for hair transplantation, advanced skin
            treatments, or medical weight loss, our team ensures clear planning,
            clinical safety, and measurable outcomes.
          </p>

          <p className="text-lg text-muted-foreground">
            Choose your treatment focus below to explore specialized programs
            tailored for international patients seeking high-quality care in
            India.
          </p>
        </div>

        {/* Treatment Areas with Images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {treatmentAreas.map((area) => (
            <a
              key={area.title}
              href={area.href}

              className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 block"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  loading="lazy"
                  decoding="async"
                  src={area.image}
                  alt={area.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-serif font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {area.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
                  {area.description}
                </p>
                <span className="inline-flex items-center gap-2 text-secondary font-semibold group-hover:gap-3 transition-all">
                  Explore Programs
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
