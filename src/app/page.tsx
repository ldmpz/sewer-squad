import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import ConversionFlow from "@/components/ConversionFlow";
import SocialProof from "@/components/SocialProof";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <TrustBar />
      <Services />
      <ConversionFlow />
      <SocialProof />
      <ContactForm />
      <Footer />
    </div>
  );
}
