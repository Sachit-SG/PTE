import { CinematicFooter } from "@/components/ui/motion-footer";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandIntro from "@/components/BrandIntro";
import VideoCourseReveal from "@/components/VideoCourseReveal";
import StudyMaterials from "@/components/StudyMaterials";
import Pricing from "@/components/pricing";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative z-10 min-h-screen bg-white">
      <Navbar />
      <Hero />
      <BrandIntro />
      <StudyMaterials />
      <VideoCourseReveal />
      <Pricing />
      <Footer />
      <CinematicFooter />
    </main>
  );
}
