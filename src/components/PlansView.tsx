import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Info,
  X,
} from 'lucide-react';
import {
  FAQS,
  PLANS,
  type BillingCycle,
  type PageView,
  type PlanItem,
} from '../data/studioData';

interface PlansViewProps {
  billingCycle: BillingCycle;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  selectedPlanId: string | null;
  onSelectPlan: (planId: string | null) => void;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function PlansView({
  billingCycle,
  onBillingCycleChange,
  selectedPlanId,
  onSelectPlan,
  onNavigate,
}: PlansViewProps) {
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({
    condicionamento: true,
    lotacao: false,
    'pausa-mudanca': false,
  });

  const isMonthly = billingCycle === 'mensal';
  const selectedPlan: PlanItem | undefined = PLANS.find(
    (p) => p.id === selectedPlanId
  );

  function handleChoosePlan(planId: string) {
    onSelectPlan(planId);
    setBannerDismissed(false);
  }

  function toggleFaq(id: string) {
    setOpenFaqIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <>
      {/* Cabeçalho da página de Planos + Breadcrumb + Seletor de periodicidade */}
      <section className="bg-surface pt-gutter-xl pb-section">
        <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
          {/* Breadcrumb */}
          <nav
            aria-label="Caminho de navegação"
            className="flex items-center gap-gutter-xs font-body text-body-sm text-on-surface-variant"
          >
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              className="hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-0.5"
            >
              Início
            </button>
            <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="text-on-surface font-label text-label-md">
              Planos
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                Planos transparentes, sem fidelidade surpresa
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Todos os planos incluem avaliação inicial gentil, treinador
                dedicado durante toda a sessão e liberdade para pausar quando
                precisar.
              </p>
            </div>

            {/* Controle de periodicidade (Tabs / Segmentado) */}
            <div className="flex flex-col items-start lg:items-end gap-gutter-xs shrink-0">
              <div
                role="tablist"
                aria-label="Periodicidade de pagamento"
                className="inline-flex items-center gap-gutter-xs p-gutter-xs rounded-lg bg-surface-container border border-outline-variant"
              >
                <button
                  type="button"
                  role="tab"
                  id="billing-monthly"
                  aria-selected={isMonthly}
                  onClick={() => onBillingCycleChange('mensal')}
                  className={`px-gutter-md py-2 rounded font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isMonthly
                      ? 'bg-surface-container-lowest text-on-surface border border-outline-variant'
                      : 'text-on-surface-variant hover:text-on-surface border border-transparent'
                  }`}
                >
                  Mensal
                </button>
                <button
                  type="button"
                  role="tab"
                  id="billing-quarterly"
                  aria-selected={!isMonthly}
                  onClick={() => onBillingCycleChange('trimestral')}
                  className={`px-gutter-md py-2 rounded font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    !isMonthly
                      ? 'bg-surface-container-lowest text-on-surface border border-outline-variant'
                      : 'text-on-surface-variant hover:text-on-surface border border-transparent'
                  }`}
                >
                  Trimestral (-15%)
                </button>
              </div>
              <span
                id="billing-note"
                className="font-body text-body-sm text-on-surface-variant"
              >
                {isMonthly
                  ? 'Cobrança mensal sem multa de cancelamento'
                  : 'Economia de 15% aplicada em todos os planos'}
              </span>
            </div>
          </div>

          {/* Feedback visual ao selecionar um plano */}
          {selectedPlan && !bannerDismissed && (
            <div
              id="plan-feedback-banner"
              role="status"
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md rounded-lg bg-success-container text-on-success-container border border-success/20"
            >
              <div className="flex items-center gap-gutter-sm">
                <CheckCircle2
                  className="w-5 h-5 text-success shrink-0"
                  aria-hidden="true"
                />
                <span id="plan-feedback-text" className="font-body text-body-md">
                  Você selecionou o {selectedPlan.name} (ciclo {billingCycle}).
                  Próximo passo: agendar sua conversa inicial gratuita.
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('inicio', 'primeira-visita')}
                  className="px-gutter-md py-2 rounded bg-success text-on-success font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Confirmar conversa inicial
                </button>
                <button
                  id="plan-feedback-close"
                  type="button"
                  aria-label="Fechar confirmação"
                  onClick={() => setBannerDismissed(true)}
                  className="inline-flex items-center justify-center w-8 h-8 rounded hover:bg-success/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <X className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* Grade de 3 Planos */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {PLANS.map((plan) => {
              const isSelected = selectedPlanId === plan.id;
              const price = isMonthly ? plan.monthlyPrice : plan.quarterlyPrice;

              return (
                <article
                  key={plan.id}
                  data-plan-name={plan.name}
                  className={`h-full p-gutter-lg lg:p-gutter-xl rounded-lg bg-surface-container-lowest flex flex-col justify-between gap-gutter-lg transition-colors duration-state-change ${
                    plan.recommended
                      ? 'border-2 border-primary'
                      : 'border border-outline-variant'
                  }`}
                >
                  <div className="flex flex-col gap-gutter-lg">
                    <header className="flex flex-col gap-gutter-xs">
                      {plan.badgeText ? (
                        <div className="flex items-center justify-between gap-gutter-xs">
                          <span className="font-label text-label-md text-on-surface-variant">
                            {plan.frequency}
                          </span>
                          <span className="px-2.5 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label text-label-sm whitespace-nowrap shrink-0">
                            {plan.badgeText}
                          </span>
                        </div>
                      ) : (
                        <span className="font-label text-label-md text-on-surface-variant">
                          {plan.frequency}
                        </span>
                      )}

                      <h2 className="font-headline text-headline-md text-on-surface">
                        {plan.id === 'individual'
                          ? 'Individual 1-a-1'
                          : plan.name}
                      </h2>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {plan.description}
                      </p>
                    </header>

                    <div className="flex items-baseline gap-gutter-xs pb-gutter-md border-b border-outline-variant">
                      <span className="font-mono text-headline-lg text-on-surface tabular-nums">
                        {price}
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        /mês
                      </span>
                    </div>

                    <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-surface-variant">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-gutter-sm"
                        >
                          <Check
                            className="w-[18px] h-[18px] text-secondary mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <footer>
                    <button
                      type="button"
                      onClick={() => handleChoosePlan(plan.id)}
                      className={`w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap ${
                        plan.recommended
                          ? 'bg-primary text-on-primary hover:bg-primary-container focus-visible:ring-offset-2'
                          : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low hover:border-outline'
                      }`}
                    >
                      <span className="font-label text-label-lg">
                        {isSelected
                          ? 'Plano selecionado ✓'
                          : `Escolher ${plan.shortName}`}
                      </span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>

          {/* Aviso informativo de tranquilidade */}
          <div
            role="alert"
            className="flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-lg bg-surface-container-low border border-outline-variant text-on-surface"
          >
            <Info
              className="w-5 h-5 text-secondary shrink-0"
              aria-hidden="true"
            />
            <span className="font-body text-body-md">
              Não cobramos taxa de matrícula e você pode testar uma conversa
              inicial gratuita antes de decidir qualquer plano.
            </span>
          </div>
        </div>
      </section>

      {/* Seção 2: Dúvidas frequentes (Acordeão interativo para divulgação progressiva) */}
      <section
        id="duvidas"
        className="bg-surface-container-low py-section border-t border-outline-variant"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary">
              Dúvidas frequentes
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Perguntas comuns de quem está começando
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Clique em qualquer pergunta para abrir a resposta detalhada.
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
            {FAQS.map((faq) => {
              const expanded = Boolean(openFaqIds[faq.id]);
              return (
                <div
                  key={faq.id}
                  className="rounded-lg bg-surface-container-lowest border border-outline-variant overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md text-left hover:bg-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span className="font-title text-title-md text-on-surface">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-on-surface-variant shrink-0 transition-transform duration-state-change ${
                        expanded ? 'rotate-180' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <div className="px-gutter-lg pb-gutter-md">
                      <p className="font-body text-body-md text-on-surface-variant">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
