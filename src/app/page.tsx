import AboutSection from "@/components/about";
import FeaturesSection from "@/components/features";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import ServicesSection from "@/components/services";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <FeaturesSection />
        <ServicesSection />
      </main>
      <Footer />
    </div>
  );
}
