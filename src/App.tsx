/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { ApplicationsAndOttSection } from './components/ApplicationsAndOttSection';
import { BookingSection } from './components/BookingSection';
import { CableTvSection } from './components/CableTvSection';
import { ComboPlansSection } from './components/ComboPlansSection';
import { Footer } from './components/Footer';
import { HardwareSection } from './components/HardwareSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocalOffersSection } from './components/LocalOffersSection';
import { BillingCycle, ComboPlan } from './data/gtplCatalog';

export default function App() {
  const [selectedPlanId, setSelectedPlanId] = useState<string>('combo-100-royal');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('1m');
  const [includeGenieOtt, setIncludeGenieOtt] = useState<boolean>(false);

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('book-now');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const nameInput = document.getElementById('booking-name');
    if (nameInput instanceof HTMLInputElement) {
      window.setTimeout(() => nameInput.focus({ preventScroll: true }), 350);
    }
  }, []);

  const handleSelectPlan = useCallback(
    (plan: ComboPlan) => {
      setSelectedPlanId(plan.id);
      scrollToBooking();
    },
    [scrollToBooking],
  );

  const handleToggleGenieOtt = useCallback(() => {
    setIncludeGenieOtt((prev) => !prev);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f172a]">
      <Header onInquireClick={scrollToBooking} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-12 sm:gap-16">
        <HeroSection onBookClick={scrollToBooking} />

        <ComboPlansSection
          selectedPlanId={selectedPlanId}
          billingCycle={billingCycle}
          includeGenieOtt={includeGenieOtt}
          onBillingCycleChange={setBillingCycle}
          onSelectPlan={handleSelectPlan}
        />

        <ApplicationsAndOttSection
          includeGenieOtt={includeGenieOtt}
          onToggleGenieOtt={handleToggleGenieOtt}
        />

        <CableTvSection />

        <LocalOffersSection />

        <HardwareSection />

        <BookingSection
          selectedPlanId={selectedPlanId}
          billingCycle={billingCycle}
          includeGenieOtt={includeGenieOtt}
          onSelectPlanId={setSelectedPlanId}
          onBillingCycleChange={setBillingCycle}
          onToggleGenieOtt={handleToggleGenieOtt}
        />
      </main>

      <Footer />
    </div>
  );
}
