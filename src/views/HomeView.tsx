import React, { useMemo, useState } from 'react';
import {
  Award,
  Building2,
  Heart,
  Home,
  KeyRound,
  Mail,
  MessageCircle,
  PlusCircle,
  Search,
  SearchX,
} from 'lucide-react';
import { PropertyCard } from '../components/PropertyCard';
import { ResilientImage } from '../components/ResilientImage';
import { useEstate } from '../context/EstateContext';
import {
  ActiveView,
  buildDirectWhatsAppUrl,
  OWNER_CONTACT,
  PropertyListing,
  STITCH_ASSETS,
} from '../data/estateData';

interface HomeViewProps {
  onNavigate: (view: ActiveView) => void;
  onSelectProperty: (property: PropertyListing) => void;
}

const CITIES = [
  { value: 'All', label: 'All Cities' },
  { value: 'Noida', label: 'Noida' },
  { value: 'Gurugram', label: 'Gurugram' },
  { value: 'Delhi', label: 'Delhi NCR' },
  { value: 'Jaipur', label: 'Jaipur' },
] as const;

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectProperty,
}) => {
  const { properties, favorites, toggleFavorite, trackEnquiry } = useEstate();
  const [city, setCity] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Buy' | 'Rent'>('All');
  const [query, setQuery] = useState<string>('');
  const [favoritesOnly, setFavoritesOnly] = useState<boolean>(false);

  const dreamPlot = useMemo(
    () => properties.find((p) => p.id === 'AE-101') || properties[0],
    [properties]
  );

  const filteredProperties = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter((p) => {
      if (city !== 'All' && p.city !== city) return false;
      if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
      if (favoritesOnly && !favorites.includes(p.id)) return false;
      if (q) {
        const hay = `${p.title} ${p.city} ${p.address} ${p.price} ${p.typeLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [properties, city, categoryFilter, favoritesOnly, favorites, query]);

  const resetFilters = () => {
    setCity('All');
    setCategoryFilter('All');
    setQuery('');
    setFavoritesOnly(false);
  };

  const headingText = favoritesOnly
    ? 'Saved Favorites'
    : categoryFilter === 'All'
      ? 'Featured Properties'
      : `${categoryFilter} Properties`;

  const dreamPlotWaUrl = buildDirectWhatsAppUrl(
    'Hello Aryan Kumar, I am interested in the Dream House Residential Plot at ₹40,000 per Gaj. Please share details.'
  );

  return (
    <div className="flex flex-col gap-8">
      {/* Top Search & Quick Category Section */}
      <section aria-label="Search and quick categories" className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <ResilientImage
              src={STITCH_ASSETS.logo}
              alt="ARYAN ESTATE emblem"
              fallbackLabel="AE"
              className="w-11 h-11 rounded-xl object-cover border border-gold shrink-0"
            />
            <div>
              <p className="font-label text-xs font-semibold text-secondary">
                Your Property, Our Priority.
              </p>
              <h1 className="font-headline text-2xl md:text-3xl font-bold text-primary">
                Find Your Next Address
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setFavoritesOnly((prev) => !prev)}
            aria-pressed={favoritesOnly}
            className={`self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-lg border font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
              favoritesOnly
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-surface-lowest text-primary border-outline-variant hover:border-gold'
            }`}
          >
            <Heart
              className={`w-4 h-4 shrink-0 ${favoritesOnly ? 'fill-gold text-gold' : 'text-gold'}`}
              aria-hidden="true"
            />
            <span className="tabular-nums">Saved ({favorites.length})</span>
          </button>
        </div>

        {/* Search Input + City Quick Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="flex-1 flex items-center gap-2 bg-surface-lowest border border-outline-variant rounded-xl px-3 py-1.5 focus-within:border-primary transition-colors"
          >
            <Search className="w-4 h-4 text-on-surface-variant shrink-0 ml-1" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search properties by city or location"
              placeholder="Search city, locality, or ₹40,000 Gaj plot..."
              className="w-full bg-transparent border-0 focus:outline-none focus:ring-0 font-body text-sm text-on-surface placeholder:text-on-surface-variant py-2"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="px-2.5 py-1 text-xs font-label font-semibold text-on-surface-variant hover:text-primary whitespace-nowrap"
              >
                Clear
              </button>
            )}
          </form>

          <div
            role="group"
            aria-label="Filter by city"
            className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
          >
            {CITIES.map((item) => {
              const active = city === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCity(item.value)}
                  className={`shrink-0 inline-flex items-center px-3.5 py-2 min-h-[40px] rounded-lg font-label text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                    active
                      ? 'bg-primary text-on-primary border border-primary'
                      : 'bg-surface-lowest border border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hero Split: Dream House Plot Offer + Buy/Sell/Rent Action Grid */}
      <section
        aria-label="Featured dream house offer and categories"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        {/* Dream House Banner */}
        <div className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-gold bg-primary min-h-[260px] flex flex-col justify-between">
          <ResilientImage
            src={STITCH_ASSETS.dreamHouseBanner}
            alt="Luxury Indian dream house and landscaped residential plot"
            fallbackLabel="Dream House Plots — ₹40,000 / Gaj"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/75 to-primary/45" />

          <div className="relative z-10 p-6 flex-1 flex flex-col justify-between gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-gold tracking-wide">
                <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Prime Plot Offer</span>
              </span>
              <span className="font-mono text-sm font-semibold text-on-primary-container tabular-nums">
                ₹40,000 / Gaj
              </span>
            </div>

            <div className="max-w-xl flex flex-col gap-2">
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-on-primary">
                Make Your Dream House
              </h2>
              <p className="font-body text-sm text-on-primary-container leading-relaxed">
                Registry-ready gated residential plots at ₹40,000 per Gaj with 40 ft roads, parks, and instant possession.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={dreamPlotWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEnquiry('Guest Visitor', 'Dream House Plot ₹40,000 / Gaj enquiry', 'whatsapp')
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-whatsapp text-on-whatsapp font-label text-xs md:text-sm font-semibold whitespace-nowrap hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
                {dreamPlot && (
                  <button
                    type="button"
                    onClick={() => onSelectProperty(dreamPlot)}
                    className="inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] rounded-lg bg-surface-lowest text-primary font-label text-xs md:text-sm font-semibold whitespace-nowrap hover:bg-gold-surface transition-colors"
                  >
                    View Plot Details
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Buy / Sell / Rent Category Actions */}
        <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
          <button
            type="button"
            onClick={() => onNavigate('buy')}
            className="bg-surface-lowest border border-gold rounded-xl p-4 flex flex-col lg:flex-row items-center lg:items-center justify-center lg:justify-start gap-2.5 lg:gap-4 text-center lg:text-left hover:bg-gold-surface/35 transition-colors duration-150"
          >
            <span className="w-11 h-11 rounded-lg bg-primary text-gold flex items-center justify-center shrink-0">
              <Home className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block font-label text-sm font-bold text-primary">Buy</span>
              <span className="block font-body text-xs text-on-surface-variant">
                Homes &amp; Plots
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('sell')}
            className="bg-surface-lowest border border-outline-variant rounded-xl p-4 flex flex-col lg:flex-row items-center lg:items-center justify-center lg:justify-start gap-2.5 lg:gap-4 text-center lg:text-left hover:border-gold transition-colors duration-150"
          >
            <span className="w-11 h-11 rounded-lg bg-gold-surface text-on-gold-surface flex items-center justify-center shrink-0">
              <PlusCircle className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block font-label text-sm font-bold text-primary">Sell</span>
              <span className="block font-body text-xs text-on-surface-variant">
                Post Property
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('rent')}
            className="bg-surface-lowest border border-outline-variant rounded-xl p-4 flex flex-col lg:flex-row items-center lg:items-center justify-center lg:justify-start gap-2.5 lg:gap-4 text-center lg:text-left hover:border-gold transition-colors duration-150"
          >
            <span className="w-11 h-11 rounded-lg bg-surface-variant text-primary flex items-center justify-center shrink-0">
              <KeyRound className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block font-label text-sm font-bold text-primary">Rent</span>
              <span className="block font-body text-xs text-on-surface-variant">
                Monthly Stay
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* Featured & Latest Properties Section */}
      <section aria-label="Featured and latest property listings" className="flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-outline-variant pb-3">
          <div>
            <h2 className="font-headline text-2xl font-bold text-primary">{headingText}</h2>
            <p className="font-body text-sm text-on-surface-variant">
              Handpicked homes, plots &amp; rentals ·{' '}
              <span className="tabular-nums font-semibold text-primary">
                {filteredProperties.length} listings
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            {(['All', 'Buy', 'Rent'] as const).map((cat) => {
              const active = categoryFilter === cat && !favoritesOnly;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFavoritesOnly(false);
                    setCategoryFilter(cat);
                  }}
                  className={`px-3 py-1.5 min-h-[38px] rounded-lg font-label text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {cat === 'All' ? 'All' : cat}
                </button>
              );
            })}
            {(city !== 'All' || categoryFilter !== 'All' || query || favoritesOnly) && (
              <button
                type="button"
                onClick={resetFilters}
                className="px-3 py-1.5 min-h-[38px] font-label text-xs font-semibold text-secondary hover:underline whitespace-nowrap"
              >
                Show All
              </button>
            )}
          </div>
        </div>

        {filteredProperties.length === 0 ? (
          <div className="bg-surface-lowest border border-outline-variant rounded-xl p-8 text-center flex flex-col items-center gap-3">
            <SearchX className="w-9 h-9 text-on-surface-variant" aria-hidden="true" />
            <h3 className="font-title text-base font-bold text-on-surface">
              No matching properties
            </h3>
            <p className="font-body text-sm text-on-surface-variant max-w-md">
              Try clearing your city or search filter, or contact Aryan Kumar directly for off-market plots.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 min-h-[42px] rounded-lg bg-primary text-on-primary font-label text-xs font-semibold hover:bg-forest transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                isFavorite={favorites.includes(prop.id)}
                onToggleFavorite={toggleFavorite}
                onSelectProperty={onSelectProperty}
                onEnquiryClick={(p, ch) =>
                  trackEnquiry('Website Visitor', `Enquired about ${p.title} (${p.price})`, ch)
                }
              />
            ))}
          </div>
        )}
      </section>

      {/* Direct Owner Connect Card (Aryan Kumar) */}
      <section
        aria-label="Owner contact"
        className="bg-primary text-on-primary rounded-2xl p-6 border border-gold flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="flex items-center gap-4 min-w-0">
          <ResilientImage
            src={STITCH_ASSETS.ownerPortrait}
            alt="Aryan Kumar, Owner of ARYAN ESTATE"
            fallbackLabel="AK"
            className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover object-top border-2 border-gold shrink-0"
          />
          <div className="min-w-0">
            <p className="font-label text-xs font-semibold text-gold tracking-wide">
              {OWNER_CONTACT.role}
            </p>
            <h2 className="font-headline text-xl md:text-2xl font-bold text-on-primary">
              {OWNER_CONTACT.name}
            </h2>
            <p className="font-body text-sm text-on-primary-container truncate">
              {OWNER_CONTACT.email} · +91 {OWNER_CONTACT.phoneDisplay}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={buildDirectWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEnquiry('Website Visitor', 'Direct WhatsApp connect with Aryan Kumar', 'whatsapp')
            }
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-whatsapp text-on-whatsapp font-label text-xs md:text-sm font-semibold whitespace-nowrap hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp {OWNER_CONTACT.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${OWNER_CONTACT.email}?subject=${encodeURIComponent(
              'Property Enquiry - ARYAN ESTATE'
            )}`}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-gold text-on-gold-surface font-label text-xs md:text-sm font-semibold whitespace-nowrap hover:opacity-90 transition-opacity"
          >
            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Email Owner</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('sell')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-primary-container text-on-primary-container border border-on-primary-container/30 font-label text-xs md:text-sm font-semibold whitespace-nowrap hover:border-gold transition-colors"
          >
            <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>List Your Property</span>
          </button>
        </div>
      </section>
    </div>
  );
};
