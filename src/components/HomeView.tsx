import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
} from 'lucide-react';
import {
  ADAPTATION_STAGES,
  PLANS,
  STUDIO_COMMITMENTS,
  STUDIO_IMAGES,
  TRAINERS,
  type BillingCycle,
  type PageView,
} from '../data/studioData';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  selectedPlanId: string | null;
  billingCycle: BillingCycle;
  onSelectPlan: (planId: string | null) => void;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

const SHIFT_OPTIONS = [
  'Manhã (06h30 às 11h00)',
  'Meio-dia (11h30 às 15h00)',
  'Tarde / Noite (16h00 às 20h30)',
  'Sábado (08h00 às 12h30)',
];

export function HomeView({
  selectedPlanId,
  billingCycle,
  onSelectPlan,
  onBillingCycleChange,
  onNavigate,
}: HomeViewProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [preferredShift, setPreferredShift] = useState(SHIFT_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    contact: string;
    planLabel: string;
    shift: string;
  } | null>(null);

  const selectedPlanObj = PLANS.find((p) => p.id === selectedPlanId);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      setFormError('Por favor, informe seu nome para prepararmos a conversa.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digitsOnly = trimmedContact.replace(/\D/g, '');
    if (!emailRegex.test(trimmedContact) && digitsOnly.length < 10) {
      setFormError(
        'Informe um WhatsApp com DDD (ex: 11 99999-9999) ou um e-mail válido.'
      );
      return;
    }

    setFormError(null);
    const planLabel = selectedPlanObj
      ? `${selectedPlanObj.name} (${billingCycle})`
      : 'Ainda vou decidir na conversa';

    setSubmittedRecord({
      name: trimmedName,
      contact: trimmedContact,
      planLabel,
      shift: preferredShift,
    });
  }

  function scrollToVisit() {
    const el = document.getElementById('primeira-visita');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <>
      {/* Hero Split */}
      <section className="bg-surface pt-gutter-xl pb-section">
        <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-gutter-lg py-gutter-sm">
              <div className="flex flex-col gap-gutter-md">
                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                  Movimento guiado, no seu ritmo e sem pressa
                </h1>
                <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                  Um estúdio silencioso pensado para quem está começando do zero
                  ou retomando o cuidado com o corpo. No máximo 3 alunos por
                  horário, com treinador atento do início ao fim.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <button
                  type="button"
                  onClick={scrollToVisit}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                >
                  <Calendar className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span className="font-label text-label-lg">
                    Agendar conversa gratuita
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('planos')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low hover:border-outline transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
                >
                  <span className="font-label text-label-lg">
                    Ver planos transparentes
                  </span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] lg:min-h-[420px] rounded-lg overflow-hidden border border-outline-variant bg-surface-container">
                <SafeImage
                  src={STUDIO_IMAGES.interior}
                  alt="Interior iluminado do Estúdio Calma com madeira natural, plantas e equipamentos organizados"
                  fallbackTitle="Ambiente tranquilo do Estúdio Calma"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Faixa de compromissos (4 colunas em largura total) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md pt-gutter-md">
            {STUDIO_COMMITMENTS.map((item) => (
              <div
                key={item.value}
                className="p-gutter-lg rounded-lg bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-xs"
              >
                <span className="font-headline text-title-lg text-on-surface tabular-nums">
                  {item.value}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metodologia de adaptação (#primeiros-30-dias) */}
      <section
        id="primeiros-30-dias"
        className="bg-surface-container-low py-section border-t border-outline-variant"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-secondary">
                Metodologia de adaptação
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Passo a passo dos seus primeiros 30 dias
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Nenhum exercício é imposto no primeiro dia. Construímos conforto
                articular e confiança antes de pensar em intensidade.
              </p>
            </div>

            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-outline-variant bg-surface-container">
              <SafeImage
                src={STUDIO_IMAGES.session}
                alt="Sessão guiada de mobilidade e postura com acompanhamento individual no Estúdio Calma"
                fallbackTitle="Sessão acompanhada passo a passo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            {ADAPTATION_STAGES.map((stage) => (
              <article
                key={stage.step}
                className="p-gutter-lg rounded-lg bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-sm"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-headline text-title-md text-on-surface">
                    {stage.step} {stage.title}
                  </span>
                  <span className="font-mono text-label-md text-secondary tabular-nums whitespace-nowrap shrink-0">
                    {stage.period}
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  {stage.summary}
                </p>
                <p className="font-body text-body-sm text-on-surface pt-gutter-xs border-t border-outline-variant">
                  Foco da etapa: {stage.focus}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Equipe de treinadores (#treinadores) */}
      <section
        id="treinadores"
        className="bg-surface py-section border-t border-outline-variant"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary">
              Equipe de treinadores
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Especialistas em quem está começando
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Você não precisa saber os nomes dos aparelhos nem chegar em forma.
              Nossa equipe explica cada movimento com calma e respeito ao seu
              ritmo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {TRAINERS.map((trainer) => (
              <article
                key={trainer.id}
                className="p-gutter-lg rounded-lg bg-surface-container-lowest border border-outline-variant grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-start"
              >
                <div className="sm:col-span-5 aspect-square rounded overflow-hidden border border-outline-variant bg-surface-container">
                  <SafeImage
                    src={trainer.imageSrc}
                    alt={trainer.imageAlt}
                    fallbackTitle={trainer.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 flex flex-col gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-title-lg text-on-surface">
                      {trainer.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-on-surface-variant">
                      <span>{trainer.role}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-label-sm tabular-nums">
                        {trainer.cref}
                      </span>
                    </div>
                  </div>

                  <p className="font-body text-body-sm text-on-surface-variant">
                    {trainer.bio}
                  </p>

                  <p className="font-label text-label-md text-secondary pt-gutter-xs">
                    {trainer.specialty}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Primeira visita guiada (#primeira-visita) */}
      <section
        id="primeira-visita"
        className="bg-surface-container-low py-section border-t border-outline-variant"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-secondary">
              Primeira visita guiada
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Agende sua conversa inicial gratuita
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Dura 30 minutos, em roupa casual mesmo. Você conhece o espaço, toma
              um café e tira todas as dúvidas antes de escolher qualquer plano.
            </p>

            <div className="flex flex-col gap-gutter-sm pt-gutter-sm text-body-sm text-on-surface-variant">
              <div className="flex items-start gap-gutter-sm">
                <MapPin
                  className="w-[18px] h-[18px] text-secondary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>Av. Edson Ramalho, 412 — Manaíra, João Pessoa, PB</span>
              </div>
              <div className="flex items-start gap-gutter-sm">
                <Clock
                  className="w-[18px] h-[18px] text-secondary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  Seg a Sex: 06h30 às 21h00 · Sáb: 08h00 às 13h00
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submittedRecord ? (
              <div
                role="status"
                className="p-gutter-lg lg:p-gutter-xl rounded-lg bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-lg"
              >
                <div className="flex items-start gap-gutter-sm p-gutter-md rounded-lg bg-success-container text-on-success-container border border-success/20">
                  <CheckCircle2
                    className="w-5 h-5 text-success mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md">
                      Solicitação de conversa registrada
                    </span>
                    <span className="font-body text-body-sm">
                      Obrigado, {submittedRecord.name}. Nossa coordenação vai
                      entrar em contato em até 2 horas úteis pelo canal{' '}
                      {submittedRecord.contact} para confirmar o melhor horário.
                    </span>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs">
                  <div className="flex flex-col gap-gutter-xs">
                    <dt className="font-label text-label-md text-on-surface-variant">
                      Plano de interesse
                    </dt>
                    <dd className="font-body text-body-md text-on-surface">
                      {submittedRecord.planLabel}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <dt className="font-label text-label-md text-on-surface-variant">
                      Turno preferido
                    </dt>
                    <dd className="font-body text-body-md text-on-surface">
                      {submittedRecord.shift}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-gutter-md py-2 rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low font-label text-label-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Alterar horário ou dados
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('planos')}
                    className="px-gutter-md py-2 rounded text-primary hover:bg-surface-container-low font-label text-label-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Revisar planos
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-gutter-lg lg:p-gutter-xl rounded-lg bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-lg"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="visit-name"
                      className="font-label text-label-md text-on-surface"
                    >
                      Seu nome
                    </label>
                    <input
                      id="visit-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Mariana Costa"
                      className="px-gutter-md py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="visit-contact"
                      className="font-label text-label-md text-on-surface"
                    >
                      WhatsApp ou e-mail
                    </label>
                    <input
                      id="visit-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="(11) 99999-9999 ou voce@email.com"
                      className="px-gutter-md py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="visit-plan"
                      className="font-label text-label-md text-on-surface"
                    >
                      Plano de interesse
                    </label>
                    <select
                      id="visit-plan"
                      value={selectedPlanId ?? ''}
                      onChange={(e) =>
                        onSelectPlan(e.target.value ? e.target.value : null)
                      }
                      className="px-gutter-md py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    >
                      <option value="">Ainda quero decidir na conversa</option>
                      {PLANS.map((plan) => (
                        <option key={plan.id} value={plan.id}>
                          {plan.name} (
                          {billingCycle === 'mensal'
                            ? plan.monthlyPrice
                            : plan.quarterlyPrice}
                          /mês)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="visit-shift"
                      className="font-label text-label-md text-on-surface"
                    >
                      Melhor turno para a conversa
                    </label>
                    <select
                      id="visit-shift"
                      value={preferredShift}
                      onChange={(e) => setPreferredShift(e.target.value)}
                      className="px-gutter-md py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    >
                      {SHIFT_OPTIONS.map((shift) => (
                        <option key={shift} value={shift}>
                          {shift}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {selectedPlanObj && (
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-surface-container-low border border-outline-variant">
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Periodicidade selecionada:{' '}
                      <strong className="text-on-surface font-label">
                        {billingCycle === 'mensal'
                          ? 'Mensal'
                          : 'Trimestral (-15%)'}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onBillingCycleChange(
                          billingCycle === 'mensal' ? 'trimestral' : 'mensal'
                        )
                      }
                      className="font-label text-label-md text-secondary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1"
                    >
                      Alternar para{' '}
                      {billingCycle === 'mensal' ? 'trimestral' : 'mensal'}
                    </button>
                  </div>
                )}

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="visit-notes"
                    className="font-label text-label-md text-on-surface"
                  >
                    Algum desconforto ou objetivo que queira contar? (opcional)
                  </label>
                  <textarea
                    id="visit-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex: trabalho sentado o dia inteiro e nunca fiz musculação..."
                    className="px-gutter-md py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-y"
                  />
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="px-gutter-md py-gutter-sm rounded bg-error-container text-on-error-container font-body text-body-sm"
                  >
                    {formError}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-xs">
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Sem cobrança, sem compromisso de matrícula.
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                  >
                    <Calendar className="w-[18px] h-[18px]" aria-hidden="true" />
                    <span className="font-label text-label-lg">
                      Confirmar solicitação
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
