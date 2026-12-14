export type ListingPurpose = 'Buy' | 'Rent';
export type PropertyCategory = 'Plot' | 'House' | 'Flat' | 'Commercial';
export type CityOption = 'Noida' | 'Gurugram' | 'Delhi' | 'Jaipur';
export type ActiveView = 'home' | 'buy' | 'sell' | 'rent' | 'admin';

export interface PropertyListing {
  id: string;
  title: string;
  category: ListingPurpose;
  propertyType: PropertyCategory;
  typeLabel: string;
  featured: boolean;
  price: string;
  subPrice: string;
  lakhs?: number;
  deposit?: string;
  city: CityOption | string;
  address: string;
  beds: string;
  baths: string;
  area: string;
  image: string;
  images?: string[];
  facilities: string[];
  description: string;
  ownerName?: string;
}

export interface PendingSubmission {
  id: string;
  title: string;
  purpose: 'Sell' | 'Rent';
  propertyType: PropertyCategory;
  owner: string;
  price: string;
  area: string;
  city: string;
  description: string;
  images: string[];
  submittedAt: string;
}

export interface CustomerEnquiry {
  id: string;
  customerName: string;
  message: string;
  preferredAction: 'whatsapp' | 'call';
  timestamp: string;
}

export const OWNER_CONTACT = {
  name: 'Aryan Kumar',
  role: 'Owner & Principal Advisor',
  email: 'aryank0083@gmail.com',
  phoneDisplay: '6396437898',
  phoneHref: 'tel:+916396437898',
  whatsappNumber: '916396437898',
} as const;

export const STITCH_ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrCIfnpAMp4tv0zqj4KhoyPv7BHOTVZrF0T43rjJUad-0gDNE1zhSv9ml7GIn1ZO0zDmuGoqfz8JmQwU5xnooVMJdJFoEvea-J0N6aVYhurcVWcPDqwB6IWz63mQMesAKpiyzU-JDpSo_-Zo2l0aNvT0n6nHfYVHiWxNosFYj_Y1P1TFPEYkvBD70wDM_HnY55pWPrezqkrvE2B0fuedOT3iUNmRO4LIMnYWEspTEGQMjXYq1bVwPj7EQJhe',
  dreamHouseBanner:
    'https://lh3.googleusercontent.com/aida/ALJJyrDfulSHBiTT-FkSKSe4pLjU2fDmTSsFNLxlBaqBEHaAd-pyofK4pjrNlx72iI0hoAoCKkmKv5F1eswq18e7IKjpw-XwMBOsjC4qWASri5Rzmo-eL1__eltaHz-qqydEyg0QnkpwMcUA5E_nvgXL7jIipZ14xxjjphXwD8_wK6crxk8PMReJvJnEpMtxZmy8teypP3NSG5rxHQsbjUcGGwGc5StjlvlC8eUQi9w0VxXNKs36sqeaEYGNfiFHqQ',
  ownerPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrBDKtFPri3d_Z9ONNZmRCbqNqrHyStt1uwZCll_pDDTS6YvDbJ-wRoVzxhG8_I9VZfEBgTyRqKgToEYkJU7PHn3ZCVjwoCpC2n1bPJX4cVkCaH2-U20xZ9fTiWHqepT6hVtoO7kDyAd0Tc5NVFJLviEVCewUpJ3ArPJzV0Ejwb3DsiHCM8yCpPiAjmWHihSC8f-TN5E-YlWo0WDD-xiNPKzOI9ZrfUxnOTscXgZCLJ7G_0i7G0WWUuyik0',
  emeraldVilla:
    'https://lh3.googleusercontent.com/aida/ALJJyrBZmqsQZKGGDQHr1IV9gX0iQVtQhNRMx-G0VOI0SrGL053jMatx5hDKqWrbMOb_wx56msZKQdx0_70qfXwU9XDtenrfEoqidYc7lzpQ54pBw0BZO9gPExuTmLnM6HIBIII8v-r26GwNfVhjgbqc-GFIp9GuFeV1zGPDrQT1bQtLw8VQLAjUzMTWkwG1hGIlvaznxD4KFEgdRcy1OFhRXkfpMYyrPBcHw2vo7Se9ESWmHbF5wbBUMPcKAtmhEDSu7OA',
  royalFlat:
    'https://lh3.googleusercontent.com/aida/ALJJyrBDgWAhNjsXBxUi_S5tBzhoVQHzk61q5yuhTvugawpMC63XbCI1MPLejQwsS07XiJxfi_7J_j1GGFe_655ypyGhHHJbH-oP1Y4Xw5yndtLzxg8Lg2fZRIcc7ZO0kRmfKUU1pnDb-J5xVbrJEGHSd-p2xHBAptx8_SY2IuJu2nLu5CtA8OjcpkPS3_i83mm53ivtTGPkPwFGbylfZOakKsxzK4kubibPu3L0uW0XqzjHuU9iI0k_ZNkDrmQn5po',
  commercialHub:
    'https://lh3.googleusercontent.com/aida/ALJJyrAjex3hAPKlUIjE7eMqY9O6efDo9Y7w8FnpRsL3HGid6NF_0hKdNpGyDXIva3-Gm6MW8CzdBLrerbEAXjbHac9myh6j8EH3Y7_vnNFg6LDmBMzekN-czbaHzJIK5MxPuIhVwPUiaWj4ifYn0ZEzQCJaRAC4CBCzmQuTejcOb0GYtzOEQ__DuMy72Avwnl3RoOKzoKYy_iKL4YCzBacmsD3hnzrvUrZ3LNNKW9wnMhim9VtmEUHcYByen4NhYzeEP5Q',
} as const;

export const INITIAL_PROPERTIES: PropertyListing[] = [
  {
    id: 'AE-101',
    title: 'Aryan Dream House Plot',
    category: 'Buy',
    propertyType: 'Plot',
    typeLabel: 'Residential Plot',
    featured: true,
    price: '₹40,000 / Gaj',
    subPrice: '100–250 Gaj Plots · Total from ₹40 Lakh',
    lakhs: 40,
    city: 'Noida',
    address: 'Sector 150 Expressway Belt, Noida, UP',
    beds: 'Custom Build',
    baths: 'Gated Block',
    area: '100–250 Gaj',
    image: STITCH_ASSETS.dreamHouseBanner,
    facilities: ['40 ft Paved Road', '24x7 Security', 'Park Facing', 'Registry Ready'],
    description:
      'Prime residential plots at ₹40,000 per Gaj ideal to make your dream house. Surrounded by lush greenery, underground electricity, sweet water supply, and immediate registry & possession.',
  },
  {
    id: 'AE-102',
    title: 'Emerald Crown Luxury Villa',
    category: 'Buy',
    propertyType: 'House',
    typeLabel: 'Independent Villa',
    featured: true,
    price: '₹1.85 Cr',
    subPrice: 'Ready to Move · Freehold',
    lakhs: 185,
    city: 'Gurugram',
    address: 'Golf Course Extension, Sector 65, Gurugram',
    beds: '4 BHK',
    baths: '4 Baths',
    area: '2,850 Sq. Ft.',
    image: STITCH_ASSETS.emeraldVilla,
    facilities: ['Private Lawn', 'Modular Kitchen', '2 Covered Parking', 'Clubhouse'],
    description:
      'Sunlit 4 BHK independent villa featuring Italian marble flooring, landscaped private lawn, spacious terrace lounge, and 3-tier gated security.',
  },
  {
    id: 'AE-103',
    title: 'Royal Crest 3 BHK Residence',
    category: 'Buy',
    propertyType: 'Flat',
    typeLabel: 'Luxury Flat',
    featured: false,
    price: '₹92 Lakh',
    subPrice: 'Semi-Furnished · East Facing',
    lakhs: 92,
    city: 'Delhi',
    address: 'Dwarka Sector 19, New Delhi',
    beds: '3 BHK',
    baths: '3 Baths',
    area: '1,720 Sq. Ft.',
    image: STITCH_ASSETS.royalFlat,
    facilities: ['Metro 400m', 'Power Backup', 'Lift & Security', 'Balcony View'],
    description:
      'Spacious 3 BHK apartment overlooking central landscaped gardens with cross-ventilation, modular wardrobes, and dedicated basement parking.',
  },
  {
    id: 'AE-104',
    title: 'Aryan Business Square',
    category: 'Rent',
    propertyType: 'Commercial',
    typeLabel: 'Commercial Space',
    featured: false,
    price: '₹55,000 / mo',
    subPrice: 'Deposit: 2 Months · Immediate',
    deposit: '₹1,10,000 (2 Months)',
    city: 'Jaipur',
    address: 'MI Road Central Plaza, Jaipur, Rajasthan',
    beds: 'Office / Retail',
    baths: '2 Washrooms',
    area: '1,250 Sq. Ft.',
    image: STITCH_ASSETS.commercialHub,
    facilities: ['Main Road Frontage', 'Central AC', 'Visitor Parking', '24x7 Power'],
    description:
      'High-visibility glass-front commercial suite ideal for corporate offices, showrooms, or boutique clinics with dedicated reception and parking.',
  },
  {
    id: 'AE-105',
    title: 'Aryan Prime Plaza Shop',
    category: 'Buy',
    propertyType: 'Commercial',
    typeLabel: 'Commercial',
    featured: false,
    price: '₹1.15 Cr',
    subPrice: 'Ground Floor · Corner Retail',
    lakhs: 115,
    city: 'Jaipur',
    address: 'MI Road Central Business District, Jaipur',
    beds: 'Ground Floor',
    baths: 'Corner Unit',
    area: '980 Sq. Ft.',
    image: STITCH_ASSETS.commercialHub,
    facilities: ['High Footfall', 'Dedicated Parking', 'Glass Frontage', '24x7 Power'],
    description:
      'Corner retail showroom with high footfall, wide road frontage, and dedicated customer parking in MI Road Central Business District.',
  },
  {
    id: 'AE-R01',
    title: 'Royal Crest 3 BHK Furnished',
    category: 'Rent',
    propertyType: 'Flat',
    typeLabel: 'Residential',
    featured: false,
    price: '₹38,000 / mo',
    subPrice: 'Deposit: ₹76,000 (2 Months)',
    deposit: '₹76,000 (2 Months)',
    city: 'Delhi',
    address: 'Dwarka Sector 19, New Delhi',
    beds: '3 BHK',
    baths: '3 Baths',
    area: '1,720 Sq. Ft.',
    image: STITCH_ASSETS.royalFlat,
    facilities: ['Semi-Furnished', 'Metro 400m', 'Power Backup', 'Covered Parking'],
    description:
      'Bright furnished 3 BHK family residence steps from Dwarka Sector 19 metro connectivity, with modular kitchen and landscaped park views.',
  },
  {
    id: 'AE-R03',
    title: 'Emerald Garden Villa Portion',
    category: 'Rent',
    propertyType: 'House',
    typeLabel: 'Residential',
    featured: true,
    price: '₹45,000 / mo',
    subPrice: 'Deposit: ₹90,000 (2 Months)',
    deposit: '₹90,000 (2 Months)',
    city: 'Gurugram',
    address: 'Sector 65, Gurugram',
    beds: '3 BHK Portion',
    baths: '3 Baths',
    area: '2,100 Sq. Ft.',
    image: STITCH_ASSETS.emeraldVilla,
    facilities: ['Private Lawn Access', 'Gated Security', 'Modular Kitchen', '2 Parking'],
    description:
      'Spacious independent villa floor featuring serene lawn access, wide balconies, and 24x7 gated community security on Golf Course Extension Road.',
  },
];

export const INITIAL_PENDING_SUBMISSIONS: PendingSubmission[] = [
  {
    id: 'SUB-01',
    title: '150 Gaj East-Facing Plot',
    purpose: 'Sell',
    propertyType: 'Plot',
    owner: 'Vikram Singh',
    price: '₹40,000 / Gaj',
    area: '150 Gaj',
    city: 'Noida Sector 150',
    description:
      'East-facing corner residential plot near Sector 150 expressway with 40 ft road and clear freehold title.',
    images: [STITCH_ASSETS.dreamHouseBanner],
    submittedAt: 'Today, 2:15 PM',
  },
  {
    id: 'SUB-02',
    title: '2 BHK Builder Floor',
    purpose: 'Sell',
    propertyType: 'Flat',
    owner: 'Neha Gupta',
    price: '₹58 Lakh',
    area: '1,050 Sq. Ft.',
    city: 'Dwarka, Delhi',
    description:
      'Newly constructed 2 BHK builder floor with lift access, stilt parking, and modular woodwork near metro.',
    images: [STITCH_ASSETS.royalFlat],
    submittedAt: 'Today, 11:40 AM',
  },
];

export const INITIAL_ENQUIRIES: CustomerEnquiry[] = [
  {
    id: 'ENQ-01',
    customerName: 'Rajesh Sharma',
    message: 'Interested in ₹40,000 / Gaj Plot · 200 Gaj',
    preferredAction: 'whatsapp',
    timestamp: '20m ago',
  },
  {
    id: 'ENQ-02',
    customerName: 'Priya Verma',
    message: 'Site visit for Emerald Crown Villa',
    preferredAction: 'call',
    timestamp: '1h ago',
  },
];

export function buildPropertyWhatsAppUrl(prop: PropertyListing): string {
  const msg = `Hello Aryan Kumar (ARYAN ESTATE), I am interested in:\nProperty: ${prop.title} (${prop.id})\nPrice: ${prop.price}\nLocation: ${prop.address}\nArea: ${prop.area}\nPlease share more details.`;
  return `https://wa.me/${OWNER_CONTACT.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

export function buildDirectWhatsAppUrl(customMessage?: string): string {
  const msg =
    customMessage ||
    'Hello Aryan Kumar, I would like to enquire about properties on ARYAN ESTATE.';
  return `https://wa.me/${OWNER_CONTACT.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
