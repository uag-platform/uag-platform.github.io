import { ArchitectureSection } from "./components/ArchitectureSection";
import { ComplianceSection } from "./components/ComplianceSection";
import { EcosystemSection } from "./components/EcosystemSection";
import { Footer } from "./components/Footer";
import { FormalProofSection } from "./components/FormalProofSection";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { PipelineSection } from "./components/PipelineSection";
import { QuickStartSection } from "./components/QuickStartSection";
import { VideoShowcase } from "./components/VideoShowcase";

export function App() {
  return (
    <div className="min-h-screen bg-[#050814] text-slate-50">
      <Navbar />
      <main>
        <Hero />
        <VideoShowcase />
        <ArchitectureSection />
        <PipelineSection />
        <EcosystemSection />
        <ComplianceSection />
        <FormalProofSection />
        <QuickStartSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
