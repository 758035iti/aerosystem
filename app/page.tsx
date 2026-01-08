import Hero from "@/components/Hero";
import Navbar from "../components/Navbar";
import Stats from "@/components/Stats";
import Description from "@/components/Description";
import Story from "@/components/Story";
import Education from "@/components/Education";
import GlobalPerspective from "@/components/GlobalPerspective";
import Team from "@/components/Team";
import Governance from "@/components/Governance";
import CTA from "@/components/Cta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-white">
      <Navbar />
      <Hero />
      <Description/>
      <Stats />
      <Story/>
      <Education/>
      <GlobalPerspective/>
      <Team/>
      <Governance/>
      <CTA/>
      <Footer/>
    </main>
  );
}

