import React, { useMemo, useState } from 'react';
import { SearchX } from 'lucide-react';
import { PropertyCard } from '../components/PropertyCard';
import { useEstate } from '../context/EstateContext';
import { PropertyListing } from '../data/estateData';

interface BuyViewProps {
  onSelectProperty: (property: PropertyListing) => void;
}

const PROPERTY_TYPES = [
  { value: 'All', label: 'All' },
  { value: 'Plot', label: 'Plots' },
  { value: 'House', label: 'Houses' },
  { value: 'Flat', label: 'Flats' },
  { value: 'Commercial', label: 'Commercial' },
] as const;

export const BuyView: React.FC<BuyViewProps> = ({ onSelectProperty }) => {
  const { properties, favorites, toggleFavorite, trackEnquiry } = useEstate();
  const [city, setCity] = useState<string>('All');
  const [budget, setBudget] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');

  const buyListings = useMemo(() => {
    return properties.filter((item) => {
      if (item.category !== 'Buy') return false;
      if (city !== 'All' && item.city !== city) return false;
      if (selectedType !== 'All' && item.propertyType !== selectedType) return false;

      const lakhs = item.lakhs ?? 50;
      if (budget === 'under-50' && lakhs > 50) return false;
      if (budget === '50-100' && (lakhs < 50 || lakhs > 100)) return false;
      if (budget === 'above-100' && lakhs <= 100) return false;

      return true;
    });
  }, [properties, city, budget, selectedType]);

  const resetFilters = () => {
    setCity('All');
    setBudget('All');
    setSelectedType('All');
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Title */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-outline-variant pb-4">
        <div>
          <h1 className="font-headline text-2xl md:text-3xl font-bold text-primary">
            Buy Property
          </h1>
          <p className="font-body text-sm text-on-surface-variant mt-1">
            Houses, flats, ₹40,000/Gaj plots &amp; commercial
          </p>
        </div>
        <span className="font-label text-sm font-semibold text-secondary tabular-nums">
          {buyListings.length} {buyListings.length === 1 ? 'Listing' : 'Listings'}
        </span>
      </div>

      {/* Filter Panel */}
      <section
        aria-label="Property filters"
        className="bg-surface-lowest border border-outline-variant rounded-xl p-4 md:p-5 flex flex-col gap-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <div>
            <label
              htmlFor="buy-filter-location"
              className="block font-label text-xs font-semibold text-on-surface-variant mb-1.5"
            >
              Location
            </label>
            <select
              id="buy-filter-location"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full min-h-[42px] rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
            >
              <option value="All">All Cities</option>
              <option value="Noida">Noida</option>
              <option value="Gurugram">Gurugram</option>
              <option value="Delhi">Delhi NCR</option>
              <option value="Jaipur">Jaipur</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="buy-filter-budget"
              className="block font-label text-xs font-semibold text-on-surface-variant mb-1.5"
            >
              Budget
            </label>
            <select
              id="buy-filter-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full min-h-[42px] rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
            >
              <option value="All">Any Budget</option>
              <option value="under-50">Up to ₹50 Lakh</option>
              <option value="50-100">₹50 Lakh – ₹1 Cr</option>
              <option value="above-100">Above ₹1 Cr</option>
            </select>
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Filter by property type"
              className="flex flex-wrap items-center gap-2"
            >
              {PROPERTY_TYPES.map((typeItem) => {
                const active = selectedType === typeItem.value;
                return (
                  <button
                    key={typeItem.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedType(typeItem.value)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-lg font-label text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container text-on-surface hover:bg-surface-high'
                    }`}
                  >
                    {typeItem.label}
                  </button>
                );
              })}
            </div>

            {(city !== 'All' || budget !== 'All' || selectedType !== 'All') && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-label text-xs font-semibold text-secondary hover:underline whitespace-nowrap"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Listings Grid */}
      {buyListings.length === 0 ? (
        <div className="bg-surface-lowest border border-outline-variant rounded-xl p-8 text-center flex flex-col items-center gap-3">
          <SearchX className="w-9 h-9 text-on-surface-variant" aria-hidden="true" />
          <h2 className="font-title text-base font-bold text-on-surface">
            No matching properties for sale
          </h2>
          <p className="font-body text-sm text-on-surface-variant max-w-md">
            Adjust your city, budget, or property type filter to explore more verified listings.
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
        <section
          aria-label="Buy property listings"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {buyListings.map((item) => (
            <PropertyCard
              key={item.id}
              property={item}
              isFavorite={favorites.includes(item.id)}
              onToggleFavorite={toggleFavorite}
              onSelectProperty={onSelectProperty}
              onEnquiryClick={(p, ch) =>
                trackEnquiry('Buy Explorer', `Enquired about ${p.title} (${p.price})`, ch)
              }
            />
          ))}
        </section>
      )}
    </div>
  );
};
