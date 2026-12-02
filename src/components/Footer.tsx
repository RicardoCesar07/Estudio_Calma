import type { PageView } from '../data/studioData';

interface FooterProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant py-gutter-xl">
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-start">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-md text-on-surface">
            Estúdio Calma
          </span>
          <p className="font-body text-body-sm text-on-surface-variant">
            Treinamento personalizado sem pressa e sem julgamentos.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">
            Horários e endereço
          </span>
          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            Seg a Sex: 06h30 às 21h00 · Sáb: 08h00 às 13h00
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            Av. Edson Ramalho, 412 — Manaíra, João Pessoa, PB
          </p>
        </div>

        <div className="flex flex-col gap-gutter-xs md:items-end">
          <span className="font-label text-label-md text-on-surface">
            Navegação rápida
          </span>
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              className="font-body text-body-sm text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1 py-0.5"
            >
              Início
            </button>
            <button
              type="button"
              onClick={() => onNavigate('planos')}
              className="font-body text-body-sm text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1 py-0.5"
            >
              Planos
            </button>
            <button
              type="button"
              onClick={() => onNavigate('planos', 'duvidas')}
              className="font-body text-body-sm text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1 py-0.5"
            >
              Dúvidas
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
