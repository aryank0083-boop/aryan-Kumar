import React, { useState } from 'react';
import {
  CheckCircle2,
  ImagePlus,
  MessageCircle,
  Phone,
  Trash2,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useEstate } from '../context/EstateContext';
import {
  ActiveView,
  buildDirectWhatsAppUrl,
  OWNER_CONTACT,
  PropertyCategory,
  STITCH_ASSETS,
} from '../data/estateData';

interface SellViewProps {
  onNavigate: (view: ActiveView) => void;
}

function readAndResizeImage(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 720;
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.78));
        } else {
          resolve(typeof reader.result === 'string' ? reader.result : '');
        }
      };
      img.onerror = () => resolve('');
      if (typeof reader.result === 'string') img.src = reader.result;
      else resolve('');
    };
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}

export const SellView: React.FC<SellViewProps> = ({ onNavigate }) => {
  const { submitProperty } = useEstate();

  const [ownerName, setOwnerName] = useState('');
  const [title, setTitle] = useState('');
  const [purpose, setPurpose] = useState<'Sell' | 'Rent'>('Sell');
  const [propertyType, setPropertyType] = useState<PropertyCategory>('Plot');
  const [price, setPrice] = useState('');
  const [area, setArea] = useState('');
  const [city, setCity] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<{ name: string; dataUrl: string }[]>([]);
  const [submittedTitle, setSubmittedTitle] = useState<string | null>(null);
  const [lastWaUrl, setLastWaUrl] = useState<string>(buildDirectWhatsAppUrl());

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = Array.from(e.target.files || []).slice(0, 6);
    if (fileList.length === 0) return;

    const processed = await Promise.all(
      fileList.map(async (file) => ({
        name: file.name,
        dataUrl: await readAndResizeImage(file),
      }))
    );

    setPhotos((prev) =>
      [...prev, ...processed.filter((item) => item.dataUrl)].slice(0, 6)
    );
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = submitProperty({
      ownerName: ownerName || 'Property Owner',
      title,
      purpose,
      propertyType,
      price,
      area,
      city,
      description,
      images: photos.map((p) => p.dataUrl),
    });

    const waMsg = `Hello Aryan Kumar (ARYAN ESTATE), I submitted a property (${created.id}) for approval:\nTitle: ${created.title}\nType: ${created.purpose} · ${created.propertyType}\nPrice: ${created.price}\nArea: ${created.area}\nLocation: ${created.city}\nDetails: ${created.description}`;
    setLastWaUrl(buildDirectWhatsAppUrl(waMsg));
    setSubmittedTitle(created.title);

    setOwnerName('');
    setTitle('');
    setPrice('');
    setArea('');
    setCity('');
    setDescription('');
    setPhotos([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="border-b border-outline-variant pb-4">
        <p className="font-label text-xs font-semibold text-secondary">
          Owner Submission
        </p>
        <h1 className="font-headline text-2xl md:text-3xl font-bold text-primary mt-0.5">
          Sell Your Property
        </h1>
        <p className="font-body text-sm text-on-surface-variant mt-1">
          Add photos, price in ₹, and details for admin approval by Aryan Kumar.
        </p>
      </div>

      {submittedTitle && (
        <div
          role="status"
          className="bg-gold-surface border border-gold rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-title text-base font-bold text-primary">
                Submitted for Admin Approval
              </h2>
              <p className="font-body text-xs sm:text-sm text-on-gold-surface mt-0.5">
                “{submittedTitle}” is now queued in the Admin Dashboard. You can also notify Aryan Kumar on WhatsApp ({OWNER_CONTACT.phoneDisplay}).
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={lastWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-whatsapp text-on-whatsapp font-label text-xs font-semibold whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Send on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center justify-center px-3.5 py-2 min-h-[40px] rounded-lg bg-primary text-on-primary font-label text-xs font-semibold whitespace-nowrap"
            >
              Open Admin Queue
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Submission Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-surface-lowest border border-outline-variant rounded-xl p-5 md:p-6 flex flex-col gap-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="sell-prop-title"
                className="block font-label text-xs font-semibold text-on-surface mb-1.5"
              >
                Property Title
              </label>
              <input
                id="sell-prop-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., 200 Gaj Corner Residential Plot"
                className="w-full min-h-[42px] rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="sell-owner-name"
                className="block font-label text-xs font-semibold text-on-surface mb-1.5"
              >
                Owner Full Name
              </label>
              <input
                id="sell-owner-name"
                type="text"
                required
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="e.g., Rajesh Verma"
                className="w-full min-h-[42px] rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="sell-purpose"
                className="block font-label text-xs font-semibold text-on-surface mb-1.5"
              >
                Listing Type
              </label>
              <select
                id="sell-purpose"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value as 'Sell' | 'Rent')}
                className="w-full min-h-[42px] rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
              >
                <option value="Sell">Sell</option>
                <option value="Rent">Rent</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="sell-category"
                className="block font-label text-xs font-semibold text-on-surface mb-1.5"
              >
                Category
              </label>
              <select
                id="sell-category"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value as PropertyCategory)}
                className="w-full min-h-[42px] rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
              >
                <option value="Plot">Plot / Land</option>
                <option value="House">Independent House</option>
                <option value="Flat">Flat / Apartment</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="sell-price"
                className="block font-label text-xs font-semibold text-on-surface mb-1.5"
              >
                Price (₹)
              </label>
              <input
                id="sell-price"
                type="text"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g., ₹40,000 / Gaj"
                className="w-full min-h-[42px] rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="sell-area"
                className="block font-label text-xs font-semibold text-on-surface mb-1.5"
              >
                Area (Sq. Ft. / Gaj)
              </label>
              <input
                id="sell-area"
                type="text"
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g., 1,800 Sq. Ft."
                className="w-full min-h-[42px] rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="sell-location"
              className="block font-label text-xs font-semibold text-on-surface mb-1.5"
            >
              City &amp; Full Address
            </label>
            <input
              id="sell-location"
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g., Sector 150, Noida, Uttar Pradesh"
              className="w-full min-h-[42px] rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <span className="block font-label text-xs font-semibold text-on-surface mb-1.5">
              Property Images (Multiple)
            </span>
            <label
              htmlFor="sell-photos"
              className="flex flex-col items-center justify-center gap-1.5 border border-dashed border-primary rounded-xl p-5 bg-surface-low cursor-pointer hover:bg-surface-variant/60 transition-colors"
            >
              <ImagePlus className="w-7 h-7 text-primary" aria-hidden="true" />
              <span className="font-label text-xs font-semibold text-primary">
                Tap to upload property photos
              </span>
              <span className="font-body text-xs text-on-surface-variant">
                Supports JPG, PNG (up to 6 photos)
              </span>
              <input
                id="sell-photos"
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoUpload}
                className="sr-only"
              />
            </label>

            {photos.length > 0 && (
              <div className="grid grid-cols-3 gap-2 mt-3">
                {photos.map((photo, idx) => (
                  <div
                    key={`${photo.name}-${idx}`}
                    className="relative rounded-lg overflow-hidden border border-outline-variant bg-surface-container"
                  >
                    <img
                      src={photo.dataUrl}
                      alt={photo.name}
                      className="w-full h-20 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(idx)}
                      aria-label={`Remove ${photo.name}`}
                      className="absolute top-1 right-1 w-6 h-6 rounded bg-black/70 text-white flex items-center justify-center hover:bg-error"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label
              htmlFor="sell-desc"
              className="block font-label text-xs font-semibold text-on-surface mb-1.5"
            >
              Description &amp; Facilities
            </label>
            <textarea
              id="sell-desc"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mention bedrooms, bathrooms, road width, parking, and nearby landmarks..."
              className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[44px] rounded-lg bg-primary text-on-primary font-label text-sm font-semibold hover:bg-forest transition-colors"
          >
            Submit Property for Approval
          </button>
        </form>

        {/* Owner Desk & Preview Sidebar */}
        <aside className="lg:col-span-5 flex flex-col gap-5">
          <div className="bg-surface-lowest border border-outline-variant rounded-xl p-5 flex flex-col gap-3">
            <p className="font-label text-xs font-semibold text-secondary">
              Live Listing Preview
            </p>
            <h2 className="font-headline text-xl font-bold text-primary">
              {title.trim() || '200 Gaj Corner Residential Plot'}
            </h2>
            <p className="font-body text-xs text-on-surface-variant">
              {city.trim() || 'Sector 150, Noida, Uttar Pradesh'}
            </p>
            <div className="flex items-center justify-between pt-3 border-t border-outline-variant text-sm">
              <span className="font-title font-bold text-primary tabular-nums">
                {price.trim() || '₹40,000 / Gaj'}
              </span>
              <span className="font-label font-semibold text-secondary tabular-nums">
                {area.trim() || '1,800 Sq. Ft.'}
              </span>
            </div>
            <p className="font-body text-xs text-on-surface-variant leading-relaxed">
              {description.trim() ||
                'Your submitted details appear in the Admin Dashboard queue for verification before going live across Buy & Rent feeds.'}
            </p>
          </div>

          <div className="bg-primary text-on-primary rounded-xl p-5 border border-gold flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <ResilientImage
                src={STITCH_ASSETS.ownerPortrait}
                alt="Aryan Kumar"
                fallbackLabel="AK"
                className="w-14 h-14 rounded-xl object-cover object-top border border-gold shrink-0"
              />
              <div className="min-w-0">
                <p className="font-label text-xs font-semibold text-gold">
                  Direct Advisory Desk
                </p>
                <h3 className="font-headline text-lg font-bold text-on-primary">
                  {OWNER_CONTACT.name}
                </h3>
                <p className="font-body text-xs text-on-primary-container truncate">
                  {OWNER_CONTACT.email}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={buildDirectWhatsAppUrl(
                  'Hello Aryan Kumar, I want to list my property on ARYAN ESTATE.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] rounded-lg bg-whatsapp text-on-whatsapp font-label text-xs font-semibold whitespace-nowrap hover:opacity-90"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={OWNER_CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] rounded-lg bg-gold text-on-gold-surface font-label text-xs font-semibold whitespace-nowrap hover:opacity-90"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call Owner</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
