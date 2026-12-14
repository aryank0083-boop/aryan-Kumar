import React, { useMemo, useState } from 'react';
import { Heart, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useEstate } from '../context/EstateContext';
import {
  buildPropertyWhatsAppUrl,
  OWNER_CONTACT,
  PropertyListing,
} from '../data/estateData';

interface RentViewProps {
  onSelectProperty: (property: PropertyListing) => void;
}

const RENT_TABS = [
  { id: 'All', label: 'All Rentals' },
  { id: 'Residential', label: 'Residential' },
  { id: 'Commercial', label: 'Commercial' },
] as const;

export const RentView: React.FC<RentViewProps> = ({ onSelectProperty }) => {
  const { properties, favorites, toggleFavorite, trackEnquiry } = useEstate();
  const [activeTab, setActiveTab] = useState<'All' | 'Residential' | 'Commercial'>('All');

  const rentals = useMemo(() => {
    return properties.filter((item) => {
      if (item.category !== 'Rent') return false;
      const rentalKind = item.propertyType === 'Commercial' ? 'Commercial' : 'Residential';
      if (activeTab !== 'All' && rentalKind !== activeTab) return false;
      return true;
    });
  }, [properties, activeTab]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-outline-variant pb-4">
        <div>
          <h1 className="font-headline text-2xl md:text-3xl font-bold text-primary">
            Rent Property
          </h1>
          <p className="font-body text-sm text-on-surface-variant mt-1">
            Monthly rent &amp; transparent deposit details
          </p>
        </div>

        {/* Residential vs Commercial Switcher */}
        <div
          role="tablist"
          aria-label="Rental category"
          className="inline-grid grid-cols-3 gap-1 bg-surface-container p-1 rounded-xl"
        >
          {RENT_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 min-h-[38px] rounded-lg font-label text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Rental Cards Grid */}
      <section
        aria-label="Rental property listings"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {rentals.map((item) => {
          const isFav = favorites.includes(item.id);
          const waUrl = buildPropertyWhatsAppUrl(item);
          const rentalKind =
            item.propertyType === 'Commercial' ? 'Commercial' : 'Residential';
          const depositText = item.deposit || '2 Months Security Deposit';

          return (
            <article
              key={item.id}
              className="bg-surface-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div className="relative">
                <button
                  type="button"
                  onClick={() => onSelectProperty(item)}
                  className="block w-full text-left"
                  aria-label={`View rental details for ${item.title}`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    fallbackLabel={item.title}
                    className="w-full h-48 object-cover"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => toggleFavorite(item.id)}
                  aria-label={isFav ? 'Remove from saved' : 'Save rental'}
                  className="absolute top-3 right-3 min-w-[40px] min-h-[40px] rounded-lg bg-surface-lowest/95 border border-outline-variant text-primary flex items-center justify-center hover:border-gold transition-colors"
                >
                  <Heart
                    className={`w-4 h-4 ${isFav ? 'fill-gold text-gold' : 'text-primary'}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div className="p-4 flex-1 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 text-xs font-label font-semibold text-secondary">
                  <span>{rentalKind} · Monthly Lease</span>
                  <span className="font-mono text-primary tabular-nums">{item.price}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProperty(item)}
                  className="text-left group"
                >
                  <h2 className="font-headline text-lg font-bold text-primary group-hover:text-secondary transition-colors">
                    {item.title}
                  </h2>
                  <p className="font-body text-xs text-on-surface-variant flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.address}</span>
                  </p>
                </button>

                <div className="grid grid-cols-2 gap-2 bg-surface-low rounded-lg p-3">
                  <div>
                    <span className="block font-label text-[11px] font-semibold text-on-surface-variant">
                      Security Deposit
                    </span>
                    <span className="font-label text-xs font-semibold text-on-surface tabular-nums">
                      {depositText}
                    </span>
                  </div>
                  <div>
                    <span className="block font-label text-[11px] font-semibold text-on-surface-variant">
                      Carpet Area
                    </span>
                    <span className="font-label text-xs font-semibold text-on-surface tabular-nums">
                      {item.area}
                    </span>
                  </div>
                </div>

                <footer className="mt-auto grid grid-cols-2 gap-2 pt-3 border-t border-outline-variant/70">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEnquiry('Rental Seeker', `Rental enquiry: ${item.title} (${item.price})`, 'whatsapp')
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] rounded-lg bg-whatsapp text-on-whatsapp font-label text-xs font-semibold whitespace-nowrap hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp Owner</span>
                  </a>
                  <a
                    href={OWNER_CONTACT.phoneHref}
                    onClick={() =>
                      trackEnquiry('Rental Seeker', `Rental call: ${item.title}`, 'call')
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] rounded-lg bg-primary text-on-primary font-label text-xs font-semibold whitespace-nowrap hover:bg-forest transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                </footer>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
