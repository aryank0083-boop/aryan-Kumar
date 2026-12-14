import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  CustomerEnquiry,
  INITIAL_ENQUIRIES,
  INITIAL_PENDING_SUBMISSIONS,
  INITIAL_PROPERTIES,
  PendingSubmission,
  PropertyCategory,
  PropertyListing,
  STITCH_ASSETS,
} from '../data/estateData';

interface SubmitPropertyInput {
  title: string;
  purpose: 'Sell' | 'Rent';
  propertyType: PropertyCategory;
  price: string;
  area: string;
  city: string;
  description: string;
  ownerName?: string;
  images?: string[];
}

interface EstateContextValue {
  properties: PropertyListing[];
  pendingSubmissions: PendingSubmission[];
  enquiries: CustomerEnquiry[];
  favorites: string[];
  enquiryCount: number;
  toggleFavorite: (id: string) => void;
  submitProperty: (input: SubmitPropertyInput) => PendingSubmission;
  approveSubmission: (id: string) => PropertyListing | null;
  rejectSubmission: (id: string) => void;
  toggleFeatured: (id: string) => void;
  deleteProperty: (id: string) => void;
  trackEnquiry: (customerName: string, message: string, preferredAction?: 'whatsapp' | 'call') => void;
}

const STORAGE_KEYS = {
  properties: 'aryan_estate_properties_v1',
  pending: 'aryan_estate_pending_v1',
  favorites: 'aryan_estate_favs',
  enquiries: 'aryan_estate_enquiries_v1',
  enquiryCount: 'aryan_estate_enquiry_count_v1',
} as const;

const EstateContext = createContext<EstateContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function pickFallbackImage(type: PropertyCategory): string {
  switch (type) {
    case 'Plot':
      return STITCH_ASSETS.dreamHouseBanner;
    case 'House':
      return STITCH_ASSETS.emeraldVilla;
    case 'Flat':
      return STITCH_ASSETS.royalFlat;
    case 'Commercial':
      return STITCH_ASSETS.commercialHub;
  }
}

function extractCityTag(locationText: string): string {
  const lower = locationText.toLowerCase();
  if (lower.includes('noida')) return 'Noida';
  if (lower.includes('gurugram') || lower.includes('gurgaon')) return 'Gurugram';
  if (lower.includes('delhi') || lower.includes('dwarka')) return 'Delhi';
  if (lower.includes('jaipur')) return 'Jaipur';
  return locationText.split(',')[0]?.trim() || 'Delhi';
}

function estimateLakhs(priceText: string): number {
  const normalized = priceText.toLowerCase().replace(/,/g, '');
  const match = normalized.match(/(\d+(?:\.\d+)?)/);
  if (!match) return 45;
  const num = parseFloat(match[1]);
  if (normalized.includes('cr')) return Math.round(num * 100);
  if (normalized.includes('lakh')) return Math.round(num);
  if (normalized.includes('gaj')) return Math.round((num * 100) / 100000);
  return Math.round(num / 100000) || 45;
}

export const EstateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<PropertyListing[]>(() =>
    readStorage<PropertyListing[]>(STORAGE_KEYS.properties, INITIAL_PROPERTIES)
  );
  const [pendingSubmissions, setPendingSubmissions] = useState<PendingSubmission[]>(() =>
    readStorage<PendingSubmission[]>(STORAGE_KEYS.pending, INITIAL_PENDING_SUBMISSIONS)
  );
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>(() =>
    readStorage<CustomerEnquiry[]>(STORAGE_KEYS.enquiries, INITIAL_ENQUIRIES)
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.favorites, ['AE-101'])
  );
  const [enquiryCount, setEnquiryCount] = useState<number>(() =>
    readStorage<number>(STORAGE_KEYS.enquiryCount, 42)
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.properties, JSON.stringify(properties));
    } catch {
      // Ignore storage quota issues
    }
  }, [properties]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.pending, JSON.stringify(pendingSubmissions));
    } catch {
      // Ignore storage quota issues
    }
  }, [pendingSubmissions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota issues
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.enquiries, JSON.stringify(enquiries));
      localStorage.setItem(STORAGE_KEYS.enquiryCount, JSON.stringify(enquiryCount));
    } catch {
      // Ignore storage quota issues
    }
  }, [enquiries, enquiryCount]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const submitProperty = (input: SubmitPropertyInput): PendingSubmission => {
    const newSub: PendingSubmission = {
      id: `SUB-${String(Date.now()).slice(-4)}`,
      title: input.title.trim(),
      purpose: input.purpose,
      propertyType: input.propertyType,
      owner: input.ownerName?.trim() || 'Property Owner',
      price: input.price.trim(),
      area: input.area.trim(),
      city: input.city.trim(),
      description: input.description.trim(),
      images:
        input.images && input.images.length > 0
          ? input.images
          : [pickFallbackImage(input.propertyType)],
      submittedAt: 'Just now',
    };
    setPendingSubmissions((prev) => [newSub, ...prev]);
    return newSub;
  };

  const approveSubmission = (id: string): PropertyListing | null => {
    const sub = pendingSubmissions.find((item) => item.id === id);
    if (!sub) return null;

    const category = sub.purpose === 'Rent' ? 'Rent' : 'Buy';
    const typeLabelMap: Record<PropertyCategory, string> = {
      Plot: 'Residential Plot',
      House: 'Independent House',
      Flat: 'Apartment / Flat',
      Commercial: 'Commercial Space',
    };

    const newListing: PropertyListing = {
      id: `AE-${String(Date.now()).slice(-3)}`,
      title: sub.title,
      category,
      propertyType: sub.propertyType,
      typeLabel: category === 'Rent' ? (sub.propertyType === 'Commercial' ? 'Commercial' : 'Residential') : typeLabelMap[sub.propertyType],
      featured: false,
      price: sub.price,
      subPrice: category === 'Rent' ? 'Verified Rental · Direct Owner' : 'Verified Listing · Ready for Inspection',
      lakhs: estimateLakhs(sub.price),
      deposit: category === 'Rent' ? '2 Months Security Deposit' : undefined,
      city: extractCityTag(sub.city),
      address: sub.city,
      beds: sub.propertyType === 'Plot' ? 'Custom Build' : sub.propertyType === 'Commercial' ? 'Commercial Unit' : 'Verified Layout',
      baths: sub.propertyType === 'Plot' ? 'Registry Ready' : 'Attached Baths',
      area: sub.area,
      image: sub.images[0] || pickFallbackImage(sub.propertyType),
      images: sub.images,
      facilities: ['Owner Verified', 'Direct Deal', 'Site Visit Available'],
      description: sub.description,
      ownerName: sub.owner,
    };

    setPendingSubmissions((prev) => prev.filter((item) => item.id !== id));
    setProperties((prev) => [newListing, ...prev]);
    return newListing;
  };

  const rejectSubmission = (id: string) => {
    setPendingSubmissions((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleFeatured = (id: string) => {
    setProperties((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, featured: !item.featured } : item
      )
    );
  };

  const deleteProperty = (id: string) => {
    setProperties((prev) => prev.filter((item) => item.id !== id));
    setFavorites((prev) => prev.filter((favId) => favId !== id));
  };

  const trackEnquiry = (
    customerName: string,
    message: string,
    preferredAction: 'whatsapp' | 'call' = 'whatsapp'
  ) => {
    const newEntry: CustomerEnquiry = {
      id: `ENQ-${String(Date.now()).slice(-4)}`,
      customerName,
      message,
      preferredAction,
      timestamp: 'Just now',
    };
    setEnquiries((prev) => [newEntry, ...prev.slice(0, 9)]);
    setEnquiryCount((prev) => prev + 1);
  };

  return (
    <EstateContext.Provider
      value={{
        properties,
        pendingSubmissions,
        enquiries,
        favorites,
        enquiryCount,
        toggleFavorite,
        submitProperty,
        approveSubmission,
        rejectSubmission,
        toggleFeatured,
        deleteProperty,
        trackEnquiry,
      }}
    >
      {children}
    </EstateContext.Provider>
  );
};

export function useEstate() {
  const ctx = useContext(EstateContext);
  if (!ctx) {
    throw new Error('useEstate must be used within EstateProvider');
  }
  return ctx;
}
