import { useState } from 'react';
import { ATTACHED_MEDIA, CONTACT_INFO } from '../data/gtplCatalog';
import { ResilientImage } from './ResilientImage';

interface FlyerItem {
  id: string;
  src: string;
  title: string;
  caption: string;
}

const GUWAHATI_FLYERS: FlyerItem[] = [
  {
    id: 'combo-offer',
    src: ATTACHED_MEDIA.guwahatiComboPoster,
    title: 'Guwahati Combo & OTT Offer',
    caption: 'Combo starts at ₹599* · 6 Months Get 1 Month Free · 12 Months Get 2 Months Free',
  },
  {
    id: 'cable-offer',
    src: ATTACHED_MEDIA.guwahatiCablePoster,
    title: '700+ Live TV & Free Hardware',
    caption: 'Free JHD-309 HD Set-Top Box & Router · Bhaskarnagar, Binovanagar, Guwahati',
  },
];

export function LocalOffersSection() {
  const [previewFlyer, setPreviewFlyer] = useState<FlyerItem | null>(null);

  return (
    <section id="local-offers" className="flex flex-col gap-6 scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Structured Guwahati Offer Plate */}
        <div className="lg:col-span-5 bg-[#f7f9ff] border border-[#e2e8f0] rounded-xl p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <div className="text-xs font-medium text-[#1a5ba0]">
              Guwahati Local Branch · Fast Installation
            </div>
            <h2 className="font-headline font-semibold text-2xl sm:text-[28px] text-[#0f172a] text-balance">
              Special Offers in Bhaskarnagar &amp; Binovanagar
            </h2>
            <p className="font-body text-sm text-[#475569] leading-relaxed">
              Visit or call our local Guwahati support desk for new fiber connections, combo packs, and same-day technician setup.
            </p>

            <div className="divide-y divide-[#e2e8f0] border-t border-b border-[#e2e8f0] mt-1">
              <div className="py-3 flex items-center justify-between gap-3 text-sm">
                <span className="font-medium text-[#0f172a]">6-Month Combo Pack</span>
                <span className="font-semibold text-[#ab3500]">Get 1 Month Free</span>
              </div>
              <div className="py-3 flex items-center justify-between gap-3 text-sm">
                <span className="font-medium text-[#0f172a]">12-Month Combo Pack</span>
                <span className="font-semibold text-[#ab3500]">Get 2 Months Free</span>
              </div>
              <div className="py-3 flex items-center justify-between gap-3 text-sm">
                <span className="font-medium text-[#0f172a]">Installation Hardware</span>
                <span className="font-semibold text-[#1a5ba0]">Set-Top Box &amp; Router Free*</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-sm text-[#0f172a] pt-1">
              <span
                className="material-symbols-outlined text-[#f16335] text-xl shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>{CONTACT_INFO.address}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={CONTACT_INFO.phoneHref}
              className="flex-1 bg-[#1a5ba0] hover:bg-[#1e69b8] text-white font-body text-sm font-medium py-3 px-4 min-h-[44px] rounded-full flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                call
              </span>
              <span className="tabular-nums">Call {CONTACT_INFO.phoneDisplay}</span>
            </a>
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex-1 bg-white hover:bg-[#f1f5f9] text-[#0f172a] border border-[#e2e8f0] font-body text-sm font-medium py-3 px-4 min-h-[44px] rounded-full flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-lg text-[#10b981]" aria-hidden="true">
                chat
              </span>
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>

        {/* Attached Promotional Flyers */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
          {GUWAHATI_FLYERS.map((flyer) => (
            <button
              key={flyer.id}
              type="button"
              onClick={() => setPreviewFlyer(flyer)}
              className="group bg-white border border-[#e2e8f0] rounded-xl overflow-hidden shadow-sm flex flex-col text-left cursor-pointer hover:border-[#1a5ba0] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a5ba0]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#f8fafc]">
                <ResilientImage
                  src={flyer.src}
                  alt={flyer.title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-200"
                  fallbackTitle={flyer.title}
                  fallbackSubtitle={flyer.caption}
                  fallbackKind="banner"
                />
              </div>
              <div className="p-3.5 flex items-center justify-between gap-2 border-t border-[#f1f5f9]">
                <div className="min-w-0">
                  <div className="font-headline font-semibold text-sm text-[#0f172a] truncate">
                    {flyer.title}
                  </div>
                  <div className="text-xs text-[#475569] truncate">
                    Click to view full poster
                  </div>
                </div>
                <span
                  className="material-symbols-outlined text-lg text-[#1a5ba0] shrink-0"
                  aria-hidden="true"
                >
                  zoom_in
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Full Flyer View */}
      {previewFlyer ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewFlyer.title}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewFlyer(null)}
        >
          <div
            className="bg-white rounded-xl max-w-lg w-full overflow-hidden shadow-xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-[#e2e8f0] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-headline font-semibold text-base text-[#0f172a] truncate">
                  {previewFlyer.title}
                </h3>
                <p className="text-xs text-[#475569] truncate">{previewFlyer.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewFlyer(null)}
                aria-label="Close preview"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-[#f1f5f9] text-[#475569] cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="max-h-[75vh] overflow-auto bg-[#f8fafc] p-2">
              <img
                src={previewFlyer.src}
                alt={previewFlyer.title}
                className="w-full h-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
