import { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  ChevronDown,
  DoorOpen,
  Menu,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import type { PageView } from '../data/studioData';

interface HeaderProps {
  activePage: PageView;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  function handleNavClick(page: PageView, sectionId?: string) {
    setDropdownOpen(false);
    setMobileOpen(false);
    onNavigate(page, sectionId);
  }

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={() => handleNavClick('inicio')}
          className="inline-flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-gutter-xs py-1 text-left shrink-0"
        >
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded bg-primary text-on-primary inline-flex items-center justify-center shrink-0"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="6" r="2.2" />
              <path d="M12 10.5c-3 0-5.5 2.1-6.5 5.2 2 .8 4.2 1.3 6.5 1.3s4.5-.5 6.5-1.3c-1-3.1-3.5-5.2-6.5-5.2Z" />
              <path d="M5 19.5c2.2.8 4.6 1 7 1s4.8-.2 7-1" />
            </svg>
          </span>
          <span className="font-headline text-title-lg text-on-surface whitespace-nowrap shrink-0">
            Estúdio Calma
          </span>
        </button>

        {/* Zone 2: Primary navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-gutter-sm"
        >
          <button
            type="button"
            onClick={() => handleNavClick('inicio')}
            aria-current={activePage === 'inicio' ? 'page' : undefined}
            className={`px-gutter-md py-2 rounded font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              activePage === 'inicio'
                ? 'bg-surface-container text-on-surface'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
            }`}
          >
            Início
          </button>

          {/* Dropdown: Como funciona */}
          <div ref={dropdownRef} className="relative inline-block">
            <button
              ref={triggerRef}
              id="nav-dropdown-trigger"
              type="button"
              aria-haspopup="true"
              aria-expanded={dropdownOpen}
              aria-controls="nav-dropdown-menu"
              onClick={(e) => {
                e.stopPropagation();
                setDropdownOpen((prev) => !prev);
              }}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">Como funciona</span>
              <ChevronDown
                className={`w-[18px] h-[18px] transition-transform duration-state-change ${
                  dropdownOpen ? 'rotate-180' : 'rotate-0'
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <ul
                role="menu"
                id="nav-dropdown-menu"
                className="absolute left-0 mt-gutter-xs w-72 rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-xs flex flex-col gap-gutter-xs z-50 shadow-sm"
              >
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleNavClick('inicio', 'primeira-visita')}
                    className="w-full text-left flex items-start gap-gutter-sm px-gutter-md py-2 rounded hover:bg-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <DoorOpen
                      className="w-[18px] h-[18px] text-secondary mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="flex flex-col">
                      <span className="font-label text-label-md text-on-surface">
                        Primeira visita guiada
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        Conheça o espaço sem compromisso
                      </span>
                    </span>
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleNavClick('inicio', 'primeiros-30-dias')}
                    className="w-full text-left flex items-start gap-gutter-sm px-gutter-md py-2 rounded hover:bg-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <TrendingUp
                      className="w-[18px] h-[18px] text-secondary mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="flex flex-col">
                      <span className="font-label text-label-md text-on-surface">
                        Metodologia de adaptação
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        Passo a passo dos primeiros 30 dias
                      </span>
                    </span>
                  </button>
                </li>
                <li
                  role="separator"
                  className="my-gutter-xs border-t border-outline-variant"
                />
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleNavClick('inicio', 'treinadores')}
                    className="w-full text-left flex items-start gap-gutter-sm px-gutter-md py-2 rounded hover:bg-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <Users
                      className="w-[18px] h-[18px] text-secondary mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="flex flex-col">
                      <span className="font-label text-label-md text-on-surface">
                        Equipe de treinadores
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        Especialistas em iniciantes
                      </span>
                    </span>
                  </button>
                </li>
              </ul>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('planos')}
            aria-current={activePage === 'planos' ? 'page' : undefined}
            className={`px-gutter-md py-2 rounded font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              activePage === 'planos'
                ? 'bg-surface-container text-on-surface'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
            }`}
          >
            Planos
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('planos', 'duvidas')}
            className="px-gutter-md py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change"
          >
            Dúvidas
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Button */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('inicio', 'primeira-visita')}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-primary text-on-primary hover:bg-primary-container active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface transition-colors transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            <Calendar className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            <span className="font-label text-label-lg">Agendar conversa</span>
          </button>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label={
              mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant text-on-surface hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-outline-variant bg-surface-container-lowest px-gutter-lg py-gutter-md"
        >
          <nav aria-label="Menu mobile" className="flex flex-col gap-gutter-xs">
            <button
              type="button"
              onClick={() => handleNavClick('inicio')}
              aria-current={activePage === 'inicio' ? 'page' : undefined}
              className={`text-left px-gutter-md py-2.5 rounded font-label text-label-lg ${
                activePage === 'inicio'
                  ? 'bg-surface-container text-on-surface'
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              Início
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('inicio', 'primeiros-30-dias')}
              className="text-left px-gutter-md py-2.5 rounded text-on-surface-variant hover:bg-surface-container-low font-label text-label-lg"
            >
              Como funciona
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('planos')}
              aria-current={activePage === 'planos' ? 'page' : undefined}
              className={`text-left px-gutter-md py-2.5 rounded font-label text-label-lg ${
                activePage === 'planos'
                  ? 'bg-surface-container text-on-surface'
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              Planos
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('planos', 'duvidas')}
              className="text-left px-gutter-md py-2.5 rounded text-on-surface-variant hover:bg-surface-container-low font-label text-label-lg"
            >
              Dúvidas
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('inicio', 'primeira-visita')}
              className="sm:hidden mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-label text-label-lg"
            >
              <Calendar className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Agendar conversa</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
