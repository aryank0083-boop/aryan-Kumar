import React from 'react';
import {
  Building2,
  Home,
  KeyRound,
  Phone,
  PlusCircle,
  ShieldCheck,
} from 'lucide-react';
import { ActiveView, OWNER_CONTACT } from '../data/estateData';

interface HeaderNavProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
}

const NAV_ITEMS: { id: ActiveView; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'buy', label: 'Buy', icon: Building2 },
  { id: 'sell', label: 'Sell', icon: PlusCircle },
  { id: 'rent', label: 'Rent', icon: KeyRound },
  { id: 'admin', label: 'Admin', icon: ShieldCheck },
];

export const HeaderNav: React.FC<HeaderNavProps> = ({ activeView, onNavigate }) => {
  return (
    <>
      {/* Desktop & Mobile Top Navigation Bar (3-zone contract) */}
      <header className="sticky top-0 z-30 bg-primary text-on-primary border-b border-gold">
        <div className="max-w-6xl mx-auto px-4 md:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Title (Single-line wordmark) */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-headline text-lg md:text-xl font-bold tracking-wide text-on-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold hover:text-gold transition-colors duration-150"
          >
            ARYAN ESTATE
          </button>

          {/* Zone 2: Desktop Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1.5 text-sm font-label font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    isActive
                      ? 'text-gold border-gold'
                      : 'text-on-primary-container border-transparent hover:text-on-primary hover:border-on-primary/40'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <a
              href={OWNER_CONTACT.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-gold text-on-gold-surface font-label text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-primary"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call {OWNER_CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-lowest/95 backdrop-blur-md border-t border-outline-variant px-2 py-1"
      >
        <ul className="grid grid-cols-5 items-center max-w-md mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full min-h-[44px] flex flex-col items-center justify-center gap-0.5 py-1 font-label text-[11px] font-semibold whitespace-nowrap transition-colors duration-150 ${
                    isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 ${isActive ? 'text-gold' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
};
