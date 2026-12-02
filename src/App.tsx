import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { PlansView } from './components/PlansView';
import type { BillingCycle, PageView } from './data/studioData';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('planos');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('mensal');
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);

  useEffect(() => {
    document.title =
      activePage === 'planos'
        ? 'Planos — Estúdio Calma'
        : 'Início — Estúdio Calma';
  }, [activePage]);

  useEffect(() => {
    if (!pendingSectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const timer = window.setTimeout(() => {
      const target = document.getElementById(pendingSectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingSectionId(null);
    }, 60);

    return () => window.clearTimeout(timer);
  }, [activePage, pendingSectionId]);

  function handleNavigate(page: PageView, sectionId?: string) {
    if (page === activePage && sectionId) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    setActivePage(page);
    setPendingSectionId(sectionId ?? null);
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'planos' ? (
          <PlansView
            billingCycle={billingCycle}
            onBillingCycleChange={setBillingCycle}
            selectedPlanId={selectedPlanId}
            onSelectPlan={setSelectedPlanId}
            onNavigate={handleNavigate}
          />
        ) : (
          <HomeView
            selectedPlanId={selectedPlanId}
            billingCycle={billingCycle}
            onSelectPlan={setSelectedPlanId}
            onBillingCycleChange={setBillingCycle}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
