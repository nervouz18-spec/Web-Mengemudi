import { useState } from 'react';
import { BenefitsSection } from './components/BenefitsSection';
import { BookingSection } from './components/BookingSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ReviewsSection } from './components/ReviewsSection';
import type {
  PackageTier,
  RegistrationMethod,
  TimeSlotId,
  Transmission,
} from './data/packages';

export default function App() {
  const [transmission, setTransmission] = useState<Transmission>('Matic');
  const [tier, setTier] = useState<PackageTier>('Reguler (10x)');
  const [slot, setSlot] = useState<TimeSlotId>('Pagi (08:00)');
  const [activeMethod, setActiveMethod] = useState<RegistrationMethod>('form');

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPackage = (
    selectedTransmission: Transmission,
    selectedTier: PackageTier
  ) => {
    setTransmission(selectedTransmission);
    setTier(selectedTier);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <BenefitsSection />
        <PricingSection onSelectPackage={handleSelectPackage} />
        <ReviewsSection />
        <BookingSection
          transmission={transmission}
          tier={tier}
          slot={slot}
          activeMethod={activeMethod}
          onChangeTransmission={setTransmission}
          onChangeTier={setTier}
          onChangeSlot={setSlot}
          onChangeMethod={setActiveMethod}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
