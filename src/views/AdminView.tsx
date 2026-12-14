import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useEstate } from '../context/EstateContext';
import {
  buildDirectWhatsAppUrl,
  OWNER_CONTACT,
} from '../data/estateData';

export const AdminView: React.FC = () => {
  const {
    properties,
    pendingSubmissions,
    enquiries,
    enquiryCount,
    approveSubmission,
    rejectSubmission,
    toggleFeatured,
    deleteProperty,
  } = useEstate();

  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const featuredCount = properties.filter((p) => p.featured).length;
  const rentCount = properties.filter((p) => p.category === 'Rent').length;

  const handleApprove = (id: string) => {
    const approved = approveSubmission(id);
    if (approved) {
      setStatusMessage(`Approved "${approved.title}" — now live in ${approved.category} listings.`);
    }
  };

  const handleReject = (id: string, title: string) => {
    rejectSubmission(id);
    setStatusMessage(`Removed "${title}" from pending queue.`);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Contextual Admin Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant pb-4">
        <div>
          <p className="font-label text-xs font-semibold text-secondary flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
            <span>Verified Admin · {OWNER_CONTACT.name} ({OWNER_CONTACT.email})</span>
          </p>
          <h1 className="font-headline text-2xl md:text-3xl font-bold text-primary mt-0.5">
            Admin Dashboard
          </h1>
        </div>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="bg-gold-surface border border-gold rounded-xl px-4 py-3 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 text-sm font-body text-on-gold-surface">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span>{statusMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            aria-label="Dismiss notification"
            className="text-on-gold-surface hover:text-primary p-1"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* KPI Overview Grid */}
      <section aria-label="Platform metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-1">
          <span className="font-label text-xs font-semibold text-on-surface-variant">
            Total Listings
          </span>
          <span className="font-headline text-2xl md:text-3xl font-bold text-primary tabular-nums">
            {properties.length}
          </span>
          <span className="font-label text-xs font-semibold text-secondary tabular-nums">
            {featuredCount} Featured Active
          </span>
        </div>

        <div className="bg-surface-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-1">
          <span className="font-label text-xs font-semibold text-on-surface-variant">
            WhatsApp Enquiries
          </span>
          <span className="font-headline text-2xl md:text-3xl font-bold text-primary tabular-nums">
            {enquiryCount}
          </span>
          <span className="font-label text-xs font-semibold text-whatsapp tabular-nums">
            +{enquiries.length} Recent
          </span>
        </div>

        <div className="bg-surface-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-1">
          <span className="font-label text-xs font-semibold text-on-surface-variant">
            Pending Approvals
          </span>
          <span className="font-headline text-2xl md:text-3xl font-bold text-primary tabular-nums">
            {pendingSubmissions.length}
          </span>
          <span className="font-label text-xs font-semibold text-secondary">
            Owner Queue
          </span>
        </div>

        <div className="bg-surface-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-1">
          <span className="font-label text-xs font-semibold text-on-surface-variant">
            Rental Inventory
          </span>
          <span className="font-headline text-2xl md:text-3xl font-bold text-primary tabular-nums">
            {rentCount}
          </span>
          <span className="font-label text-xs font-semibold text-on-surface-variant">
            Residential &amp; Commercial
          </span>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Pending Approvals Queue */}
        <section
          aria-label="Pending property approvals"
          className="lg:col-span-6 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-xl font-bold text-primary">
              Pending Approvals
            </h2>
            <span className="font-label text-xs font-semibold text-secondary tabular-nums">
              {pendingSubmissions.length} Pending
            </span>
          </div>

          {pendingSubmissions.length === 0 ? (
            <div className="bg-surface-lowest border border-outline-variant rounded-xl p-6 text-center font-body text-sm text-on-surface-variant">
              All submissions reviewed.
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {pendingSubmissions.map((sub) => (
                <article
                  key={sub.id}
                  className="bg-surface-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-label text-[11px] font-semibold text-secondary">
                        {sub.purpose} · {sub.propertyType} · {sub.submittedAt}
                      </p>
                      <h3 className="font-title text-base font-bold text-primary mt-0.5">
                        {sub.title}
                      </h3>
                      <p className="font-body text-xs text-on-surface-variant mt-0.5">
                        {sub.owner} · {sub.city} · {sub.area}
                      </p>
                    </div>
                    <span className="font-label text-sm font-bold text-secondary tabular-nums shrink-0">
                      {sub.price}
                    </span>
                  </div>

                  {sub.description && (
                    <p className="font-body text-xs text-on-surface-variant line-clamp-2">
                      {sub.description}
                    </p>
                  )}

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleApprove(sub.id)}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[40px] rounded-lg bg-primary text-on-primary font-label text-xs font-semibold hover:bg-forest transition-colors"
                    >
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Approve</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReject(sub.id, sub.title)}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[40px] rounded-lg bg-error-container text-on-error-container font-label text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                      <X className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Reject</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Manage Listings & Recent Enquiries */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <section aria-label="Manage active properties" className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-xl font-bold text-primary">
                Manage Listings
              </h2>
              <span className="font-label text-xs font-semibold text-on-surface-variant tabular-nums">
                {properties.length} Active
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {properties.map((item) => (
                <div
                  key={item.id}
                  className="bg-surface-lowest border border-outline-variant rounded-xl px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-title text-sm font-bold text-on-surface truncate">
                      {item.title}
                    </p>
                    <p className="font-body text-xs text-on-surface-variant tabular-nums">
                      {item.category} · {item.city} · {item.price}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleFeatured(item.id)}
                      aria-pressed={item.featured}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] rounded-lg font-label text-xs font-semibold whitespace-nowrap transition-colors ${
                        item.featured
                          ? 'bg-gold text-on-gold-surface'
                          : 'bg-surface-container text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      <Star
                        className={`w-3.5 h-3.5 ${item.featured ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{item.featured ? 'Featured' : 'Standard'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProperty(item.id)}
                      aria-label={`Delete ${item.title}`}
                      className="w-9 h-9 rounded-lg bg-error-container text-on-error-container flex items-center justify-center hover:opacity-90 transition-opacity"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Customer Enquiries */}
          <section
            aria-label="Customer enquiries"
            className="bg-surface-lowest border border-outline-variant rounded-xl p-4 md:p-5 flex flex-col gap-3"
          >
            <h2 className="font-headline text-lg font-bold text-primary">
              Recent Enquiries
            </h2>

            <div className="divide-y divide-outline-variant">
              {enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-title text-sm font-bold text-on-surface">
                      {enq.customerName}{' '}
                      <span className="font-body text-xs font-normal text-on-surface-variant">
                        · {enq.timestamp}
                      </span>
                    </p>
                    <p className="font-body text-xs text-on-surface-variant truncate mt-0.5">
                      {enq.message}
                    </p>
                  </div>

                  {enq.preferredAction === 'whatsapp' ? (
                    <a
                      href={buildDirectWhatsAppUrl(
                        `Hello ${enq.customerName}, following up on your ARYAN ESTATE enquiry: ${enq.message}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg bg-whatsapp text-on-whatsapp font-label text-xs font-semibold whitespace-nowrap shrink-0 hover:opacity-90"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Reply</span>
                    </a>
                  ) : (
                    <a
                      href={OWNER_CONTACT.phoneHref}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg bg-primary text-on-primary font-label text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-forest"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Call</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
