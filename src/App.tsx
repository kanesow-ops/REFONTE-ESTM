import { useState } from 'react';
import { AdmissionsContactSection } from './components/AdmissionsContactSection';
import { BrochureModal } from './components/BrochureModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InstitutionSection } from './components/InstitutionSection';
import { Navbar } from './components/Navbar';
import { NewsSection } from './components/NewsSection';
import { ProgramModal } from './components/ProgramModal';
import { ProgramsSection } from './components/ProgramsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ProgramItem } from './data/estmData';

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);
  const [preselectedProgramTitle, setPreselectedProgramTitle] = useState<string | undefined>(
    undefined
  );
  const [brochureOpen, setBrochureOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleApplyForProgram = (program: ProgramItem) => {
    setPreselectedProgramTitle(program.title);
    setSelectedProgram(null);
    scrollToSection('admissions');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0A1D3D]">
      <Navbar onApplyClick={() => scrollToSection('admissions')} />

      <main className="flex-1">
        <HeroSection
          onExplorePrograms={() => scrollToSection('formations')}
          onOpenBrochure={() => setBrochureOpen(true)}
        />

        <ProgramsSection onSelectProgram={(program) => setSelectedProgram(program)} />

        <InstitutionSection />

        <NewsSection />

        <TestimonialsSection />

        <AdmissionsContactSection preselectedProgramTitle={preselectedProgramTitle} />
      </main>

      <Footer />

      <ProgramModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onApplyForProgram={handleApplyForProgram}
      />

      <BrochureModal open={brochureOpen} onClose={() => setBrochureOpen(false)} />
    </div>
  );
}
