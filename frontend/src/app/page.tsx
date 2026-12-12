
import HeroSection from "@/components/home/HeroSection";
import TrustHighlights from "@/components/home/TrustHighlights";
import HowItWorks from "@/components/home/HowItWorks";
import RolesSection from "@/components/home/RolesSection";
import TransparencySection from "@/components/home/TransparencySection";
import FAQSection from "@/components/home/FAQSection";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F8F3]">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        <HeroSection />

        <TrustHighlights />

        <HowItWorks />

        <RolesSection />

        <TransparencySection />

        <FAQSection />

        <CTASection />

      </div>
    </main>
  );
}
