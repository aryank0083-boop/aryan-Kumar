import { useEffect, useState } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { PropertyModal } from './components/PropertyModal';
import { EstateProvider, useEstate } from './context/EstateContext';
import { ActiveView, OWNER_CONTACT, PropertyListing } from './data/estateData';
import { AdminView } from './views/AdminView';
import { BuyView } from './views/BuyView';
import { HomeView } from './views/HomeView';
import { RentView } from './views/RentView';
import { SellView } from './views/SellView';

function parseHashView(): ActiveView {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'buy' || hash === 'sell' || hash === 'rent' || hash === 'admin') {
    return hash;
  }
  return 'home';
}

function EstateShell() {
  const { favorites, toggleFavorite, trackEnquiry } = useEstate();
  const [activeView, setActiveView] = useState<ActiveView>(() => parseHashView());
  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(null);

  useEffect(() => {
    const onHashChange = () => setActiveView(parseHashView());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (view: ActiveView) => {
    setActiveView(view);
    window.location.hash = view;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <HeaderNav activeView={activeView} onNavigate={handleNavigate} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 pt-6 pb-24 md:pb-12">
        {activeView === 'home' && (
          <HomeView onNavigate={handleNavigate} onSelectProperty={setSelectedProperty} />
        )}
        {activeView === 'buy' && <BuyView onSelectProperty={setSelectedProperty} />}
        {activeView === 'sell' && <SellView onNavigate={handleNavigate} />}
        {activeView === 'rent' && <RentView onSelectProperty={setSelectedProperty} />}
        {activeView === 'admin' && <AdminView />}
      </main>

      <footer className="hidden md:block border-t border-outline-variant bg-surface-low">
        <div className="max-w-6xl mx-auto px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs font-body text-on-surface-variant">
          <p>
            ARYAN ESTATE · {OWNER_CONTACT.name} · {OWNER_CONTACT.email}
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => handleNavigate('buy')}
              className="hover:text-primary font-label font-semibold"
            >
              Buy Properties
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('rent')}
              className="hover:text-primary font-label font-semibold"
            >
              Rentals
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('sell')}
              className="hover:text-primary font-label font-semibold"
            >
              Sell Property
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('admin')}
              className="hover:text-primary font-label font-semibold"
            >
              Admin Dashboard
            </button>
          </div>
        </div>
      </footer>

      <PropertyModal
        property={selectedProperty}
        isFavorite={selectedProperty ? favorites.includes(selectedProperty.id) : false}
        onToggleFavorite={toggleFavorite}
        onClose={() => setSelectedProperty(null)}
        onEnquiryClick={(prop, ch) =>
          trackEnquiry('Property Modal', `Enquired about ${prop.title} (${prop.price})`, ch)
        }
      />
    </div>
  );
}

export default function App() {
  return (
    <EstateProvider>
      <EstateShell />
    </EstateProvider>
  );
}
