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
  PackageCode,
  PackageTier,
  RegistrationMethod,
  ScheduleType,
  TimeSlotId,
  Transmission,
} from './data/packages';

export default function App() {
  const [transmission, setTransmission] = useState<Transmission>('Matic');
  const [tier, setTier] = useState<PackageTier>('Reguler (10x)');
  const [scheduleType, setScheduleType] = useState<ScheduleType>('Reguler (Senin–Jumat)');
  const [packageCode, setPackageCode] = useState<PackageCode>('A');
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
    selectedTier: PackageTier,
    selectedSchedule?: ScheduleType,
    selectedCode?: PackageCode
  ) => {
    setTransmission(selectedTransmission);
    setTier(selectedTier);
    if (selectedSchedule) setScheduleType(selectedSchedule);
    if (selectedCode) setPackageCode(selectedCode);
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
          scheduleType={scheduleType}
          packageCode={packageCode}
          onChangeTransmission={setTransmission}
          onChangeTier={setTier}
          onChangeSlot={setSlot}
          onChangeMethod={setActiveMethod}
          onChangeScheduleType={setScheduleType}
          onChangePackageCode={setPackageCode}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
