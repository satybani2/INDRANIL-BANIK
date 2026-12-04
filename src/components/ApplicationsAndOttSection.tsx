import {
  ATTACHED_MEDIA,
  BROADBAND_APPLICATIONS,
  GENIE_ADDON,
} from '../data/gtplCatalog';
import { ResilientImage } from './ResilientImage';

interface ApplicationsAndOttSectionProps {
  includeGenieOtt: boolean;
  onToggleGenieOtt: () => void;
}

export function ApplicationsAndOttSection({
  includeGenieOtt,
  onToggleGenieOtt,
}: ApplicationsAndOttSectionProps) {
  return (
    <section id="applications" className="flex flex-col gap-10 scroll-mt-20">
      {/* Website Plate 1: Broadband Applications (from GTPL Fiber Applications Ad) */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline font-semibold text-2xl sm:text-[28px] text-[#0f172a] text-balance">
              Broadband Applications — Better with GTPL Fiber
            </h2>
            <p className="font-body text-sm text-[#475569]">
              Faster · Smarter · Entertaining across every room in your home
            </p>
          </div>
          <span className="text-xs font-medium text-[#1a5ba0] whitespace-nowrap">
            High Speed Internet · Reliable Connection · Local Support
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {BROADBAND_APPLICATIONS.map((app) => (
            <div
              key={app.id}
              className="bg-[#f7f9ff] border border-[#e2e8f0] rounded-xl p-5 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-lg bg-white border border-[#e2e8f0] flex items-center justify-center shrink-0 text-[#1a5ba0]">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                    {app.icon}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline font-semibold text-lg text-[#0f172a]">
                    {app.title}
                  </h3>
                  <p className="font-body text-sm text-[#475569] leading-relaxed">
                    {app.description}
                  </p>
                </div>
              </div>
              <div className="pt-2 border-t border-[#e2e8f0] flex items-center justify-between text-xs text-[#475569]">
                <span>Recommended Speed</span>
                <span className="font-semibold text-[#1a5ba0] tabular-nums">
                  {app.recommendedSpeed}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Website Plate 2: GTPL Genie+ 30+ OTTs Add-on */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7">
          <div className="h-full rounded-xl overflow-hidden border border-[#e2e8f0] shadow-sm bg-[#0f172a]">
            <ResilientImage
              src={ATTACHED_MEDIA.ottGenieBanner}
              alt="30+ OTTs, 1 Subscription with GTPL Genie+ starting at ₹299 per month"
              className="w-full h-full object-cover block"
              fallbackTitle="30+ OTTs, 1 Subscription with GTPL Genie+"
              fallbackSubtitle="Start streaming Prime Video, JioHotstar, Sony LIV, ZEE5 & more at ₹299/month*."
              fallbackKind="tv"
            />
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#e2e8f0] rounded-xl p-6 flex flex-col justify-between gap-5 shadow-sm">
          <div className="flex flex-col gap-3">
            <div className="text-xs font-medium text-[#ab3500]">
              Optional OTT Upgrade · 30+ Apps in 1 Plan
            </div>
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-headline font-semibold text-2xl text-[#0f172a] text-balance">
                {GENIE_ADDON.name}
              </h3>
              <div className="text-right shrink-0">
                <span className="font-headline font-bold text-2xl text-[#1a5ba0] tabular-nums">
                  ₹{GENIE_ADDON.monthlyPrice}
                </span>
                <span className="block text-xs text-[#94a3b8]">/month*</span>
              </div>
            </div>

            <p className="font-body text-sm text-[#475569] leading-relaxed">
              {GENIE_ADDON.summary}
            </p>

            <div className="pt-3 border-t border-[#f1f5f9] text-xs text-[#475569] leading-relaxed">
              <span className="font-medium text-[#0f172a]">Included Platforms: </span>
              {GENIE_ADDON.apps.join(' · ')}
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleGenieOtt}
            aria-pressed={includeGenieOtt}
            className={`w-full py-3 px-5 min-h-[44px] rounded-full text-sm font-medium transition-colors duration-150 flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a5ba0] ${
              includeGenieOtt
                ? 'bg-[#10b981] hover:bg-[#059669] text-white'
                : 'bg-[#1a5ba0] hover:bg-[#1e69b8] text-white'
            }`}
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              {includeGenieOtt ? 'check_circle' : 'add_circle'}
            </span>
            <span>
              {includeGenieOtt
                ? 'GTPL Genie+ Added to Booking (+₹299/mo)'
                : 'Add GTPL Genie+ (+₹299/mo)'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
