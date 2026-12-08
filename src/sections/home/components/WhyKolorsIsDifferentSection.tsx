import { Award, Users, ShieldCheck } from "lucide-react";

const credentials = [
  {
    icon: Award,
    title:
      "Hair, Skin and Weight Management Consultations",
    subtitle: "Discuss clinician credentials and treatment locations before booking",
    description: (
      <>
        <p>
          Ask who will assess and perform your treatment, and confirm their qualifications and registration details before booking.
        </p>

        <p className="mt-3 font-semibold">We specialize in:</p>

        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Advanced Hair Transplantation (FUE & Regrowth Therapies)</li>
          <li>
            Clinical Skin Treatments (Acne, Anti-Aging, Laser, Scar Revision)
          </li>
          <li>Doctor-Supervised Medical Weight Loss Programs</li>
        </ul>

        <p className="mt-3">
          A clinician should assess suitability, alternatives, risks and follow-up for each treatment.
        </p>
      </>
    ),
  },
  {
    icon: Users,
    title: "Multidisciplinary Medical Approach for Complete Transformation",
    subtitle: "Discuss your treating team and care plan.",
    description: (
      <>
        <p>
          Kolors Luxe operates under a collaborative treatment framework where
          surgeons, physicians, dermatologists, physiotherapists, certified
          nutritionists and paramedical teams work together.
        </p>

        <p className="mt-3 font-semibold">The care team can discuss:</p>

        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Accurate diagnosis</li>
          <li>Personalized treatment planning</li>
          <li>Procedure-specific risks</li>
          <li>Expected recovery</li>
          <li>Follow-up and maintenance</li>
        </ul>

        <p className="mt-3">
          For international patients visiting India, this means fewer clinic
          visits, structured treatment timelines and coordinated care under one
          roof.
        </p>
      </>
    ),
  },
  {
    icon: ShieldCheck,
    title:
      "Ask About Your Treating Clinic and Clinician",
    subtitle: "Treatment information before travel",
    description: (
      <>
        <p>
          Ask the team which clinician and facility will provide your treatment, what qualifications apply, and which follow-up appointments are required.
        </p>

        <p className="mt-3 font-semibold">We follow:</p>

        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Strict sterilization & surgical safety standards</li>
          <li>Transparent documentation</li>
          <li>Ethical medical practices</li>
          <li>Confidential patient handling</li>
          <li>International patient care coordination</li>
        </ul>

        <p className="mt-3">
          Ask about the facility, clinical team and recovery plan before committing.
        </p>
      </>
    ),
  },
];

export const WhyKolorsIsDifferentSection = () => {
  return (
    <section id="why-kolors" className="py-24 bg-background">
      <div className="container mx-auto px-6 lg:px-6">
        {/* Section Header */}
        <div className="text-center max-w-6xl mx-auto mb-12">
          <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
            Licensed & Regulated Clinical Facility
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 mobile-heading">
            Why Kolors Luxe Is the Preferred Choice for International Patients
            in India
          </h2>
          <p className="text-lg text-muted-foreground">
            At Kolors Luxe, every treatment is built on clinical science,
            advanced medical technology and globally aligned healthcare
            protocols. We don’t offer temporary cosmetic fixes , we deliver
            structured, medically supervised transformation in hair restoration,
            aesthetic dermatology and medical weight loss.
          </p>

          <p className="text-lg text-muted-foreground">
            International patients choose Kolors Luxe because we combine
            world-class expertise with India's medical excellence and cost
            advantage without compromising safety, transparency or long-term
            results.
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {credentials.map((item) => (
            <div
              key={item.title}
              className="bg-card rounded-2xl p-8 shadow-card hover:shadow-elegant transition-all duration-500 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-secondary font-semibold text-sm mb-3">
                {item.subtitle}
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
