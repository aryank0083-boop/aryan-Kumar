import React, { useEffect } from 'react';
import { Heart, MapPin, MessageCircle, Phone, X } from 'lucide-react';
import {
  buildPropertyWhatsAppUrl,
  OWNER_CONTACT,
  PropertyListing,
} from '../data/estateData';
import { ResilientImage } from './ResilientImage';

interface PropertyModalProps {
  property: PropertyListing | null;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
  onEnquiryClick?: (property: PropertyListing, channel: 'whatsapp' | 'call') => void;
}

export const PropertyModal: React.FC<PropertyModalProps> = ({
  property,
  isFavorite,
  onToggleFavorite,
  onClose,
  onEnquiryClick,
}) => {
  useEffect(() => {
    if (!property) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [property, onClose]);

  if (!property) return null;

  const waUrl = buildPropertyWhatsAppUrl(property);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-property-title"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-surface-lowest w-full max-w-lg rounded-t-2xl sm:rounded-2xl max-h-[90vh] overflow-y-auto p-5 flex flex-col gap-4 border border-outline-variant"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-label text-xs font-semibold text-secondary">
              {property.category} · {property.typeLabel}
              {property.featured ? ' · Featured' : ''}
            </p>
            <h2
              id="modal-property-title"
              className="font-headline text-xl font-bold text-primary mt-0.5"
            >
              {property.title}
            </h2>
            <p className="font-body text-xs text-on-surface-variant flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
              <span>{property.address}</span>
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(property.id)}
              aria-label={isFavorite ? 'Remove from saved properties' : 'Save property'}
              className="w-10 h-10 rounded-lg bg-surface-low border border-outline-variant text-primary flex items-center justify-center hover:border-gold transition-colors"
            >
              <Heart
                className={`w-4 h-4 ${isFavorite ? 'fill-gold text-gold' : ''}`}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close property details"
              className="w-10 h-10 rounded-lg bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-high transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <ResilientImage
          src={property.image}
          alt={property.title}
          fallbackLabel={property.title}
          className="w-full h-56 object-cover rounded-xl"
        />

        <div className="flex items-center justify-between bg-surface-low rounded-xl p-4 border border-outline-variant">
          <div>
            <span className="block font-label text-xs font-semibold text-on-surface-variant">
              {property.category === 'Rent' ? 'Monthly Rent' : 'Price'}
            </span>
            <p className="font-title text-xl font-bold text-primary tabular-nums mt-0.5">
              {property.price}
            </p>
            <p className="font-body text-xs text-on-surface-variant mt-0.5">
              {property.subPrice}
            </p>
          </div>
          <div className="text-right">
            <span className="block font-label text-xs font-semibold text-on-surface-variant">
              Area
            </span>
            <p className="font-title text-base font-bold text-on-surface tabular-nums mt-0.5">
              {property.area}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-surface-container rounded-lg p-2.5">
            <span className="block font-label text-[11px] font-semibold text-on-surface-variant">
              Config
            </span>
            <span className="font-title text-sm font-semibold text-on-surface mt-0.5 block">
              {property.beds}
            </span>
          </div>
          <div className="bg-surface-container rounded-lg p-2.5">
            <span className="block font-label text-[11px] font-semibold text-on-surface-variant">
              Zone / Bath
            </span>
            <span className="font-title text-sm font-semibold text-on-surface mt-0.5 block">
              {property.baths}
            </span>
          </div>
          <div className="bg-surface-container rounded-lg p-2.5">
            <span className="block font-label text-[11px] font-semibold text-on-surface-variant">
              Listing ID
            </span>
            <span className="font-mono text-xs font-semibold text-primary mt-0.5 block tabular-nums">
              {property.id}
            </span>
          </div>
        </div>

        <div>
          <h3 className="font-title text-sm font-bold text-on-surface mb-1">
            Description &amp; Facilities
          </h3>
          <p className="font-body text-sm text-on-surface-variant leading-relaxed">
            {property.description}
          </p>
          <p className="font-label text-xs font-semibold text-secondary mt-2">
            Key Highlights: {property.facilities.join(' · ')}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-outline-variant">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onEnquiryClick?.(property, 'whatsapp')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-whatsapp text-on-whatsapp font-label text-sm font-semibold whitespace-nowrap hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </a>
          <a
            href={OWNER_CONTACT.phoneHref}
            onClick={() => onEnquiryClick?.(property, 'call')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-primary text-on-primary font-label text-sm font-semibold whitespace-nowrap hover:bg-forest transition-colors"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call {OWNER_CONTACT.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
