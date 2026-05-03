import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Solutions } from "@/components/Solutions";
import { Metrics } from "@/components/Metrics";
import { WhyJaraki } from "@/components/WhyJaraki";
import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Solutions />
      <Metrics />
      <WhyJaraki />
      <CallToAction />
      <Footer />
    </main>
  );
}
