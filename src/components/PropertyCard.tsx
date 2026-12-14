import React from 'react';
import { Heart, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  buildPropertyWhatsAppUrl,
  OWNER_CONTACT,
  PropertyListing,
} from '../data/estateData';
import { ResilientImage } from './ResilientImage';

interface PropertyCardProps {
  property: PropertyListing;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectProperty: (property: PropertyListing) => void;
  onEnquiryClick?: (property: PropertyListing, channel: 'whatsapp' | 'call') => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  isFavorite,
  onToggleFavorite,
  onSelectProperty,
  onEnquiryClick,
}) => {
  const waUrl = buildPropertyWhatsAppUrl(property);

  return (
    <article className="bg-surface-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5">
      <div className="relative">
        <button
          type="button"
          onClick={() => onSelectProperty(property)}
          className="block w-full text-left focus-visible:outline-2 focus-visible:outline-primary"
          aria-label={`View details for ${property.title}`}
        >
          <ResilientImage
            src={property.image}
            alt={property.title}
            fallbackLabel={property.title}
            className="w-full h-48 object-cover"
          />
        </button>

        <button
          type="button"
          onClick={() => onToggleFavorite(property.id)}
          aria-label={
            isFavorite
              ? `Remove ${property.title} from saved properties`
              : `Save ${property.title} to favorites`
          }
          aria-pressed={isFavorite}
          className="absolute top-3 right-3 min-w-[40px] min-h-[40px] rounded-lg bg-surface-lowest/95 border border-outline-variant text-primary flex items-center justify-center hover:border-gold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-gold"
        >
          <Heart
            className={`w-4 h-4 ${isFavorite ? 'fill-gold text-gold' : 'text-primary'}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="p-4 flex-1 flex flex-col gap-3">
        {/* Clean unboxed metadata kicker */}
        <div className="flex items-center justify-between gap-2 text-xs font-label font-semibold text-secondary">
          <span className="truncate">
            {property.category} · {property.typeLabel}
            {property.featured ? ' · Featured' : ''}
          </span>
          <span className="font-mono text-on-surface-variant tabular-nums shrink-0">
            {property.id}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelectProperty(property)}
          className="text-left flex items-start justify-between gap-3 group focus-visible:outline-2 focus-visible:outline-primary rounded"
        >
          <div className="min-w-0">
            <h3 className="font-headline text-lg font-bold text-primary group-hover:text-secondary transition-colors duration-150">
              {property.title}
            </h3>
            <p className="font-body text-xs text-on-surface-variant flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
              <span className="truncate">{property.address}</span>
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-title text-base font-bold text-primary tabular-nums whitespace-nowrap">
              {property.price}
            </p>
            <p className="font-label text-xs font-semibold text-secondary tabular-nums whitespace-nowrap">
              {property.area}
            </p>
          </div>
        </button>

        {/* Unboxed specification line */}
        <p className="text-xs font-label font-medium text-on-surface-variant">
          {property.beds} · {property.baths} · {property.facilities[0] || property.subPrice}
        </p>

        <footer className="mt-auto grid grid-cols-2 gap-2 pt-3 border-t border-outline-variant/70">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onEnquiryClick?.(property, 'whatsapp')}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] rounded-lg bg-whatsapp text-on-whatsapp font-label text-xs font-semibold whitespace-nowrap hover:opacity-90 transition-opacity duration-150"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <a
            href={OWNER_CONTACT.phoneHref}
            onClick={() => onEnquiryClick?.(property, 'call')}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] rounded-lg bg-primary text-on-primary font-label text-xs font-semibold whitespace-nowrap hover:bg-forest transition-colors duration-150"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>
        </footer>
      </div>
    </article>
  );
};
