import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  MembershipTier,
  PersonalTrainer,
  TrainingProgram,
} from './config/gymConfig';
import { initLenisWithGSAP } from './utils/scrollController';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FacilitiesStackSection } from './components/FacilitiesStackSection';
import { EquipmentStudio3D } from './components/three/EquipmentStudio3D';
import { ProgramsHorizontalSection } from './components/ProgramsHorizontalSection';
import { TrainersSection } from './components/TrainersSection';
import { WhyChooseAndTestimonialsSection } from './components/WhyChooseAndTestimonialsSection';
import { MembershipSection } from './components/MembershipSection';
import { GallerySection } from './components/GallerySection';
import { ContactAndFooterSection } from './components/ContactAndFooterSection';
import { JoinModal, ProgramModal } from './components/ActionModals';

export default function App() {
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [joinIntent, setJoinIntent] = useState('7-Day Trial Pass');
  const [selectedProgram, setSelectedProgram] = useState<TrainingProgram | null>(null);

  useEffect(() => {
    const cleanupLenis = initLenisWithGSAP();
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.clearTimeout(refreshId);
      cleanupLenis();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const openJoinModal = (intent = '7-Day Trial Pass') => {
    setJoinIntent(intent);
    setJoinModalOpen(true);
  };

  const handleBookTrainer = (trainer: PersonalTrainer) => {
    openJoinModal(`1-on-1 Assessment with ${trainer.name}`);
  };

  const handleSelectTier = (tier: MembershipTier, billing: 'monthly' | 'annual') => {
    const price = billing === 'monthly' ? tier.monthlyPrice : tier.annualMonthlyPrice;
    openJoinModal(`${tier.name} Membership ($${price}/mo · ${billing})`);
  };

  return (
    <div className="min-h-screen bg-[#08080A] text-[#F4F4F6]">
      <Navbar onOpenJoinModal={openJoinModal} />

      <main>
        <HeroSection onOpenJoinModal={openJoinModal} />
        <AboutSection />
        <FacilitiesStackSection onOpenJoinModal={openJoinModal} />
        <EquipmentStudio3D />
        <ProgramsHorizontalSection onSelectProgram={(prog) => setSelectedProgram(prog)} />
        <TrainersSection onBookTrainer={handleBookTrainer} />
        <WhyChooseAndTestimonialsSection />
        <MembershipSection onSelectTier={handleSelectTier} />
        <GallerySection />
        <ContactAndFooterSection onOpenJoinModal={openJoinModal} />
      </main>

      <JoinModal
        isOpen={joinModalOpen}
        initialIntent={joinIntent}
        onClose={() => setJoinModalOpen(false)}
      />

      <ProgramModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onBookProgram={(intent) => {
          setSelectedProgram(null);
          openJoinModal(intent);
        }}
      />
    </div>
  );
}
