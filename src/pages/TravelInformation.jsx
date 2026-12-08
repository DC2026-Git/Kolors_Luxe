import Header from "@/components/layout/Header";
import HeroSection from "@/sections/travel/components/HeroSection";
import PackagesOverview from "@/sections/travel/components/PackagesOverview";
import AccordionSection from "@/sections/travel/components/AccordionSection";
import PackageTypesSection from "@/sections/travel/components/PackageTypesSection";
import TreatmentsSection from "@/sections/travel/components/TreatmentsSection";
import ComparisonTables from "@/sections/travel/components/ComparisonTables";
import HowToProceed from "@/sections/travel/components/HowToProceed";
import ImportantNote from "@/sections/travel/components/ImportantNote";
import Footer from "@/components/layout/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <PackagesOverview />
        <AccordionSection />
        <PackageTypesSection />
        <TreatmentsSection />
        <ComparisonTables />
        <HowToProceed />
        <ImportantNote />
        {/* <section className="py-16 bg-background" aria-labelledby="travel-checklist-title">
          <div className="container mx-auto px-6 lg:px-8 max-w-5xl">
            <h2 id="travel-checklist-title" className="text-3xl md:text-4xl font-bold text-foreground mb-5">Before you arrange travel</h2>
            <p className="text-muted-foreground mb-6">Request a written plan for your specific treatment. A package’s stay length is not the time needed to see final results.</p>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl bg-card border border-border p-6"><h3 className="text-xl font-semibold mb-2">Clinical plan</h3><p>Confirm your clinician’s name, qualifications and registration; treating facility; suitability, alternatives, risks, recovery and follow-up schedule.</p></div>
              <div className="rounded-2xl bg-card border border-border p-6"><h3 className="text-xl font-semibold mb-2">Travel and aftercare</h3><p>Ask how long to stay, when you can fly, how complications are handled, who to contact after returning home, and what extra care could cost.</p></div>
              <div className="rounded-2xl bg-card border border-border p-6"><h3 className="text-xl font-semibold mb-2">Your quote</h3><p>Get treatment and travel inclusions, exclusions, taxes, deposit terms and cancellation conditions in writing before paying.</p></div>
              <div className="rounded-2xl bg-card border border-border p-6"><h3 className="text-xl font-semibold mb-2">International and NRI patients</h3><p>Check your documentation, visa requirements where applicable, and the exact treatment and travel providers before booking.</p></div>
            </div>
          </div>
        </section> */}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
